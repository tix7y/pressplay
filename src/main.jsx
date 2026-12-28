import React from "react";
import { createRoot } from "react-dom/client";
import { telegramReady } from "./lib/telegram.js";
import CupProtocol from "./pages/CupProtocol.jsx";
import "./styles.css";

telegramReady();
createRoot(document.getElementById("root")).render(<React.StrictMode><CupProtocol /></React.StrictMode>);
