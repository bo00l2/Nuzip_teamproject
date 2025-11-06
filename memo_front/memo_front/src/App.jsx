import React from "react";
import { ScrapProvider } from "./context/ScrapContext";
import ScrapPage from "./components/ScrapPage";

export default function App() {
  return (
    <ScrapProvider>
      <ScrapPage />
    </ScrapProvider>
  );
}
