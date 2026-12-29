import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WickGame } from "@/components/wick-game";
import "@/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WickGame />
  </StrictMode>,
);
