import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./globals.css";

// A refresh always starts at the top (the hero), instead of the browser restoring an old scroll
// position that leaves "Hi, I'm Moussa" half under the fixed navbar. Links to a #section still work.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!window.location.hash) window.scrollTo(0, 0);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
