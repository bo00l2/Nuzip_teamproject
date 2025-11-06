import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ScrapProvider } from "./context/ScrapContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ScrapProvider>
      <App />
    </ScrapProvider>
  </React.StrictMode>
);
