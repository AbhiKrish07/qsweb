import { createRoot } from "react-dom/client";
import App from "./App";
import "./site/site.css";
import "./site/fonts.css";
import "./site/spacing.css";
import "./site/theme.css";

createRoot(document.getElementById("root")!).render(<App />);
