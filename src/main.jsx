import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/animations.css";
import "./styles/polish.css";
import "./styles/gallery.css";
import "./styles/extras.css";
import "./styles/lock.css";
import "./styles/surprises.css";

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
