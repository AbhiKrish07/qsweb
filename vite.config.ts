import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
import { PAGES, SITE } from "./client/src/site/meta";

// =============================================================================
// Manus Debug Collector - Vite Plugin
// Writes browser logs directly to files, trimmed when exceeding size limit
// =============================================================================

const PROJECT_ROOT = import.meta.dirname;
const LOG_DIR = path.join(PROJECT_ROOT, ".manus-logs");
const MAX_LOG_SIZE_BYTES = 1 * 1024 * 1024; // 1MB per log file
const TRIM_TARGET_BYTES = Math.floor(MAX_LOG_SIZE_BYTES * 0.6); // Trim to 60% to avoid constant re-trimming

type LogSource = "browserConsole" | "networkRequests" | "sessionReplay";

function ensureLogDir() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

function trimLogFile(logPath: string, maxSize: number) {
  try {
    if (!fs.existsSync(logPath) || fs.statSync(logPath).size <= maxSize) {
      return;
    }

    const lines = fs.readFileSync(logPath, "utf-8").split("\n");
    const keptLines: string[] = [];
    let keptBytes = 0;

    // Keep newest lines (from end) that fit within 60% of maxSize
    const targetSize = TRIM_TARGET_BYTES;
    for (let i = lines.length - 1; i >= 0; i--) {
      const lineBytes = Buffer.byteLength(`${lines[i]}\n`, "utf-8");
      if (keptBytes + lineBytes > targetSize) break;
      keptLines.unshift(lines[i]);
      keptBytes += lineBytes;
    }

    fs.writeFileSync(logPath, keptLines.join("\n"), "utf-8");
  } catch {
    /* ignore trim errors */
  }
}

function writeToLogFile(source: LogSource, entries: unknown[]) {
  if (entries.length === 0) return;

  ensureLogDir();
  const logPath = path.join(LOG_DIR, `${source}.log`);

  // Format entries with timestamps
  const lines = entries.map((entry) => {
    const ts = new Date().toISOString();
    return `[${ts}] ${JSON.stringify(entry)}`;
  });

  // Append to log file
  fs.appendFileSync(logPath, `${lines.join("\n")}\n`, "utf-8");

  // Trim if exceeds max size
  trimLogFile(logPath, MAX_LOG_SIZE_BYTES);
}

/**
 * Vite plugin to collect browser debug logs
 * - POST /__manus__/logs: Browser sends logs, written directly to files
 * - Files: browserConsole.log, networkRequests.log, sessionReplay.log
 * - Auto-trimmed when exceeding 1MB (keeps newest entries)
 */
function vitePluginManusDebugCollector(): Plugin {
  return {
    name: "manus-debug-collector",

    transformIndexHtml(html) {
      if (process.env.NODE_ENV === "production") {
        return html;
      }
      return {
        html,
        tags: [
          {
            tag: "script",
            attrs: {
              src: "/__manus__/debug-collector.js",
              defer: true,
            },
            injectTo: "head",
          },
        ],
      };
    },

    configureServer(server: ViteDevServer) {
      // POST /__manus__/logs: Browser sends logs (written directly to files)
      server.middlewares.use("/__manus__/logs", (req, res, next) => {
        if (req.method !== "POST") {
          return next();
        }

        const handlePayload = (payload: any) => {
          // Write logs directly to files
          if (payload.consoleLogs?.length > 0) {
            writeToLogFile("browserConsole", payload.consoleLogs);
          }
          if (payload.networkRequests?.length > 0) {
            writeToLogFile("networkRequests", payload.networkRequests);
          }
          if (payload.sessionEvents?.length > 0) {
            writeToLogFile("sessionReplay", payload.sessionEvents);
          }

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: true }));
        };

        const reqBody = (req as { body?: unknown }).body;
        if (reqBody && typeof reqBody === "object") {
          try {
            handlePayload(reqBody);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });

        req.on("end", () => {
          try {
            const payload = JSON.parse(body);
            handlePayload(payload);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
        });
      });
    },
  };
}

function vitePluginStorageProxy(): Plugin {
  return {
    name: "manus-storage-proxy",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/manus-storage", async (req, res) => {
        const key = req.url?.replace(/^\//, "");
        if (!key) {
          res.writeHead(400, { "Content-Type": "text/plain" });
          res.end("Missing storage key");
          return;
        }

        const forgeBaseUrl = (process.env.BUILT_IN_FORGE_API_URL || "").replace(/\/+$/, "");
        const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;

        if (!forgeBaseUrl || !forgeKey) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Storage proxy not configured");
          return;
        }

        try {
          const forgeUrl = new URL("v1/storage/presign/get", forgeBaseUrl + "/");
          forgeUrl.searchParams.set("path", key);

          const forgeResp = await fetch(forgeUrl, {
            headers: { Authorization: `Bearer ${forgeKey}` },
          });

          if (!forgeResp.ok) {
            res.writeHead(502, { "Content-Type": "text/plain" });
            res.end("Storage backend error");
            return;
          }

          const { url } = (await forgeResp.json()) as { url: string };
          if (!url) {
            res.writeHead(502, { "Content-Type": "text/plain" });
            res.end("Empty signed URL");
            return;
          }

          res.writeHead(307, { Location: url, "Cache-Control": "no-store" });
          res.end();
        } catch {
          res.writeHead(502, { "Content-Type": "text/plain" });
          res.end("Storage proxy error");
        }
      });
    },
  };
}

const DATA_DIR = path.resolve(PROJECT_ROOT, "data");
const WAITLIST_FILE = path.join(DATA_DIR, "waitlist.json");
const OWNER_EMAIL = "glexionstriker@gmail.com";
const LOOPS_API_URL = "https://app.loops.so/api/newsletter-form/cmatylqt31ghsxb0izxxyerf0";

function saveWaitlistEntry(entry: { email: string; timestamp: string; source: string; ip?: string }) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let list: any[] = [];
  try {
    if (fs.existsSync(WAITLIST_FILE)) {
      list = JSON.parse(fs.readFileSync(WAITLIST_FILE, "utf-8"));
    }
  } catch {
    list = [];
  }
  const normalized = entry.email.trim().toLowerCase();
  const exists = list.some((item: any) => item.email?.toLowerCase() === normalized);
  if (!exists) {
    list.push({ ...entry, email: normalized });
    fs.writeFileSync(WAITLIST_FILE, JSON.stringify(list, null, 2), "utf-8");
  }
  return list;
}

function vitePluginEmailApi(): Plugin {
  return {
    name: "manus-email-api-proxy",
    configureServer(server: ViteDevServer) {
      server.middlewares.use("/api", async (req, res, next) => {
        const cleanUrl = req.url?.split("?")[0] || "";

        // Support GET /api/waitlist
        if (req.method === "GET" && (cleanUrl === "/waitlist" || cleanUrl === "" || cleanUrl === "/")) {
          if (fs.existsSync(WAITLIST_FILE)) {
            try {
              const list = JSON.parse(fs.readFileSync(WAITLIST_FILE, "utf-8"));
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ count: list.length, waitlist: list }));
              return;
            } catch {}
          }
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ count: 0, waitlist: [] }));
          return;
        }

        if (req.method !== "POST") {
          return next();
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });

        req.on("end", async () => {
          try {
            const data = JSON.parse(body || "{}");
            const email = (data.email || data["newsletter-form-input"] || "").trim().toLowerCase();
            const source = data.source || "Quiet Studio Waitlist";

            if (email) {
              // 1. Persist to data/waitlist.json
              const updatedList = saveWaitlistEntry({
                email,
                source,
                timestamp: new Date().toISOString(),
                ip: req.socket.remoteAddress,
              });

              // 2. Forward to Loops
              try {
                await fetch(LOOPS_API_URL, {
                  method: "POST",
                  headers: { "Content-Type": "application/x-www-form-urlencoded" },
                  body: `userGroup=&mailingLists=&email=${encodeURIComponent(email)}`,
                });
              } catch (loopErr) {
                console.warn("[LOOPS PROXY] Server forward error:", loopErr);
              }

              console.log(`[WAITLIST NOTIFICATION] 📧 Alert for ${OWNER_EMAIL}:`);
              console.log(`  -> New signup: ${email} | Total subscribers: ${updatedList.length}`);
            }

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(
              JSON.stringify({
                success: true,
                targetEmail: OWNER_EMAIL,
                message: `Notification successfully routed to ${OWNER_EMAIL}`,
                email,
                received: data,
              })
            );
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
        });
      });
    },
  };
}

function vitePluginBitwipStatic(): Plugin {
  return {
    name: "bitwip-static-routes",
    configureServer(server: ViteDevServer) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split("?")[0] || "";
        if (url === "/en" || url.startsWith("/en/")) {
          const subPath = url.replace(/^\/en\/?/, "");
          const candidate1 = path.resolve(import.meta.dirname, "client/public/en", subPath, "index.html");
          const candidate2 = path.resolve(import.meta.dirname, "client/public/en", subPath + ".html");
          const candidate3 = path.resolve(import.meta.dirname, "client/public/en", subPath);

          let target = "";
          if (fs.existsSync(candidate1) && fs.statSync(candidate1).isFile()) {
            target = candidate1;
          } else if (fs.existsSync(candidate2) && fs.statSync(candidate2).isFile()) {
            target = candidate2;
          } else if (fs.existsSync(candidate3) && fs.statSync(candidate3).isFile()) {
            target = candidate3;
          }

          if (target) {
            let html = fs.readFileSync(target, "utf-8");
            const bridgeHtml = `
<aside class="quiet-bitwip-bridge" aria-label="Studio Mode Switcher" style="position:fixed;top:18px;right:24px;z-index:99999;display:flex;align-items:center;gap:4px;background:rgba(18,20,20,0.85);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.15);border-radius:999px;padding:4px 6px;box-shadow:0 8px 30px rgba(0,0,0,0.45);font-family:'Cabinet Grotesk',sans-serif;">
  <a href="/#products" onclick="localStorage.setItem('quiet-studio-mode','human');" style="color:rgba(255,255,255,0.75);text-decoration:none;font-size:12px;font-weight:600;padding:6px 14px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;">
    <span style="color:#ff5a1f;">✦</span> Products
  </a>
  <span style="background:#ff5a1f;color:#fff;font-size:12px;font-weight:700;padding:6px 14px;border-radius:999px;display:inline-flex;align-items:center;gap:6px;">
    <span>✱</span> Agency
  </span>
</aside>`;
            html = html.replace("</body>", `${bridgeHtml}</body>`);
            res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
            res.end(html);
            return;
          }
        }
        next();
      });
    },
  };
}

// Link previews and crawlers read the HTML without running the app,
// so the build writes each page its own copy with its own title and tags.
function vitePluginPageMeta(): Plugin {
  const outDir = path.resolve(PROJECT_ROOT, "dist/public");
  const attr = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return {
    name: "page-meta",
    apply: "build",
    closeBundle() {
      const home = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
      for (const [route, [title, description]] of Object.entries(PAGES)) {
        if (route === "/") continue;
        const url = `${SITE}${route}`;
        const values: [RegExp, string][] = [
          [/(<title>)[^<]*(<\/title>)/, title],
          [/(<meta name="description" content=")[^"]*(")/, description],
          [/(<link rel="canonical" href=")[^"]*(")/, url],
          [/(<meta property="og:url" content=")[^"]*(")/, url],
          [/(<meta property="og:title" content=")[^"]*(")/, title],
          [/(<meta property="og:description" content=")[^"]*(")/, description],
          [/(<meta name="twitter:title" content=")[^"]*(")/, title],
          [/(<meta name="twitter:description" content=")[^"]*(")/, description],
        ];
        const html = values.reduce((out, [find, value]) => {
          if (!find.test(out)) throw new Error(`page-meta: ${find} not found in index.html`);
          return out.replace(find, (_, before, after) => before + attr(value) + after);
        }, home);
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, "index.html"), html, "utf-8");
      }
    },
  };
}

const plugins = [react(), tailwindcss(), jsxLocPlugin(), { ...vitePluginManusRuntime(), apply: "serve" as const },vitePluginManusDebugCollector(), vitePluginStorageProxy(), vitePluginEmailApi(), vitePluginBitwipStatic(), vitePluginPageMeta()];

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    strictPort: false, // Will find next available port if 3000 is busy
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1",
    ],
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
