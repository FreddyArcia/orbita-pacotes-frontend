import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";

import "./index.css";
import { signatureRL, signatureRLdev } from "./lib/signatureConsole.ts";

declare global {
  function render(): void;
}

globalThis.render = () => {
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
if (import.meta.env.MODE === "development") {
  console.info("Running in development mode");
  console.info(signatureRLdev, 'color: #fdcb6e;');
  globalThis.render()
} else {
  console.info(signatureRL, 'color: #6f98a8;');
}