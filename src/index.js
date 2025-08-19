import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css"; // <-- bootstrap
import "./index.css"; // optional if you want extra styles

const root = createRoot(document.getElementById("root"));
root.render(<App />);
