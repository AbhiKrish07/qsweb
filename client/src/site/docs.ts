/** What each page in the folders says. Facts come from the repositories, live sites and store listings. */
export type Doc = { note: string; photo?: string; body?: string[]; points?: string[]; links: [string, string][]; template?: string };

export const DOCS: Record<string, Doc> = {
  "QuietStudio OS": {
    "photo": "https://public-files.gumroad.com/jv0srhc1h4r9wq7bpq3neabkggeb",
    "template": "quietstudio-os",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/quietstudio"
      ]
    ]
  },
  "Startup UI": {
    "photo": "https://public-files.gumroad.com/k2bxkfon1zjc4x74ai4e8l9oc119",
    "template": "startup-ui",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/startupui"
      ]
    ]
  },
  "Team UI": {
    "photo": "https://public-files.gumroad.com/n95ezu1dsl2245j5hurj80o40yr4",
    "template": "team-ui",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/teamui"
      ]
    ]
  },
  "Creator OS": {
    "photo": "https://public-files.gumroad.com/4b3otqxbcxvpqvq7avp5n30oqdln",
    "template": "creator-os",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/CreatorOS"
      ]
    ]
  },
  "Aesthetic OS": {
    "photo": "https://public-files.gumroad.com/40yer12n66yjdrfuli3v8fg5kfmw",
    "template": "aesthetic-os",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/AestheticOS"
      ]
    ]
  },
  "Weekly Planner": {
    "photo": "https://public-files.gumroad.com/upmvf3p4qncje27t33azz3j6hhfp",
    "template": "minimalist-weekly-planner",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/egqxje"
      ]
    ]
  },
  "The Annual Reset": {
    "photo": "https://public-files.gumroad.com/h3iuxs8eami4b1k5ytkjow6mx9jo",
    "template": "the-annual-reset",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/Theannualreset"
      ]
    ]
  },
  "Phone UI": {
    "photo": "https://public-files.gumroad.com/csnjdzximte8w9d6yjkgaz0p8r2y",
    "template": "phone-ui",
    "note": "On Gumroad",
    "links": [
      [
        "Get the template",
        "https://quietstudioo.gumroad.com/l/phoneui"
      ]
    ]
  },
  "Zen OS": {
    "note": "March 2026",
    "body": [
      "Where the Blitz experiments ended up. The live app opens as Zen, which calls itself ambient intelligence: a living canvas for your digital life that anticipates what you need and helps with the chaos.",
      "The repository is larger than any Blitz version before it, with separate parts for memory, indexing, proactive behaviour and a bridge to your computer."
    ],
    "points": [
      "Memory engine and indexer",
      "Proactive suggestions",
      "A bridge to the PC"
    ],
    "links": [
      [
        "Open the live app",
        "https://blitz-zen-app.vercel.app"
      ],
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/zenai"
      ]
    ],
    "photo": "/assets/docs/blitz.jpg"
  },
  "Blitz app": {
    "note": "Live on the web",
    "body": [
      "The live build of the assistant that began as Blitz and now introduces itself as Zen. Open it and walk through the short introduction to try it."
    ],
    "points": [],
    "links": [
      [
        "Open the live app",
        "https://blitz-zen-app.vercel.app"
      ],
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/zenai"
      ]
    ],
    "photo": "/assets/docs/blitz.jpg"
  },
  "Blitz v5": {
    "note": "28 February 2026",
    "body": [
      "The fifth version of Blitz, an assistant that lives in the browser with a Python back end.",
      "This is the round where it grew up: it added sign-in, client handling, an agency layer and embeddings."
    ],
    "points": [
      "Sign-in",
      "Agency layer",
      "Embeddings"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/blitzv5"
      ]
    ]
  },
  "Blitz v4": {
    "note": "22 February 2026",
    "body": [
      "A same-week iteration on v3. The notable addition is a system-control module, the first step towards the assistant doing things on the computer and not only answering."
    ],
    "points": [
      "Hub, canvas, forge, nexus and studio screens",
      "System control"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/blitzv4"
      ]
    ]
  },
  "Blitz v3": {
    "note": "22 February 2026",
    "body": [
      "The version that was set up to be deployed: a single Python server in front of the Blitz screens, with the configuration to run it online."
    ],
    "points": [
      "Hub, canvas, forge, nexus and studio screens",
      "Deploy configuration"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/blitzv3"
      ]
    ]
  },
  "Blitz v1": {
    "note": "21 February 2026",
    "body": [
      "The first Blitz. My own description on GitHub was “nothing much just another ai”.",
      "It already had the set of screens the later versions kept building on: a hub, a canvas, a forge, a nexus and a studio."
    ],
    "points": [],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/blitzv1"
      ]
    ]
  },
  "LearnLoop": {
    "note": "Live on the web",
    "body": [
      "A notebook-native learning coach. It lives inside your work, seeing what you write, where you hesitate and which mistake keeps coming back.",
      "It turns those small signals into a clearer next step, without asking you to stop studying and explain yourself to a chatbot."
    ],
    "points": [
      "Private by default",
      "Built for real studying"
    ],
    "links": [
      [
        "Visit LearnLoop",
        "https://learnloop-qs.vercel.app"
      ]
    ],
    "photo": "/assets/docs/learnloop.jpg"
  },
  "JungleMind": {
    "note": "A thinking engine",
    "body": [
      "JungleMind is presented as an AI system that reasons through a problem carefully before answering, with an API you can plug into."
    ],
    "points": [],
    "links": [
      [
        "Open the page",
        "/junglemind.html"
      ]
    ],
    "photo": "/assets/docs/jungle.jpg"
  },
  "Campus QuickSplit": {
    "note": "Built for GDG, with Flutter",
    "body": [
      "An app for splitting expenses and settling debts, made for students, roommates, trip groups and campus clubs.",
      "It reduces a tangle of who-owes-whom down to the fewest possible payments."
    ],
    "points": [
      "Five ways to split a bill",
      "Receipt scanning",
      "Groups and friends, saved on your device"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/campus_quicksplit"
      ]
    ]
  },
  "Capture Recursion": {
    "note": "Context engine",
    "body": [
      "The research build behind Capture. Its idea: don't store more, assemble the smallest set of context a goal actually needs.",
      "It works out when different names mean the same person or thing, and flags when two sources contradict each other."
    ],
    "points": [
      "Takes voice, PDFs, images, chats and notes",
      "Spots contradictions",
      "Connects to AI tools through MCP"
    ],
    "links": [
      [
        "Open the demo",
        "https://capture-beta-two.vercel.app"
      ],
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/capturerecursion"
      ]
    ],
    "photo": "/assets/docs/recursion.jpg"
  },
  "Piko for Windows": {
    "note": "Port in progress",
    "body": [
      "Piko is a menu-bar and notch companion for Mac. This is its port to Windows 10 and 11, built with Tauri: Rust for the system work and a web interface for the windows."
    ],
    "points": [
      "Now playing, lyrics and app volume",
      "A pet, sticky notes and reminders",
      "Ambient mode and a screen saver"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/pikowindows"
      ]
    ]
  },
  "AR Follow-Up": {
    "note": "Healthcare billing",
    "body": [
      "Billing teams sort through thousands of unpaid claims by hand to decide which to chase. This ranks them and drafts the follow-up."
    ],
    "points": [
      "A priority score with a reason you can defend",
      "AI-written follow-up drafts",
      "A dashboard with filters and status tracking"
    ],
    "links": [
      [
        "Code on GitHub",
        "https://github.com/AbhiKrish07/recursionproject"
      ]
    ]
  }
};
