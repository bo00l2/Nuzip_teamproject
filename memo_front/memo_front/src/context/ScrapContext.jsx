import { createContext, useContext, useState } from "react";

const ScrapContext = createContext();

export function ScrapProvider({ children }) {
  const [scraps, setScraps] = useState([]);

  return (
    <ScrapContext.Provider value={{ scraps, setScraps }}>
      {children}
    </ScrapContext.Provider>
  );
}

export function useScrap() {
  return useContext(ScrapContext);
}
