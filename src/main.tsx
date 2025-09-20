import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { ContextsProvider } from "./components/ContextsProvider.tsx";
import "./tailwind.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ContextsProvider>
      <App />
    </ContextsProvider>
  </StrictMode>,
);
