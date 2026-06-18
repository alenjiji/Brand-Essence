import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// The design system is the single source of truth: tokens first, then the
// global scaffolding. Never hard-code a hex — it all flows from these.
import "./design-system/styles.css";
import "./design-system/app.css";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
