// ============================================
// Entry Point Aplikasi
// React merender komponen App ke dalam
// elemen HTML dengan id "root".
// ============================================

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

// Import global styles
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
