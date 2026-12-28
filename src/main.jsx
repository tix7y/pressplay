import React from "react";
import { createRoot } from "react-dom/client";
import { telegramReady } from "./lib/telegram.js";
import Showcase from "./pages/Showcase.jsx";
import AuditGrid from "./pages/AuditGrid.jsx";
import "./styles.css";

telegramReady();
const Page = window.location.pathname === "/audit" ? AuditGrid : Showcase;
createRoot(document.getElementById("root")).render(<React.StrictMode><Page /></React.StrictMode>);
