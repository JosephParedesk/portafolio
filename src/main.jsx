import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./App.jsx";
import "./estilos.css";

// reducedMotion="user": si el sistema pide menos movimiento, motion apaga transformaciones y deja solo opacidad.
createRoot(document.getElementById("raiz")).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
