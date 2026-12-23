import { createContext, useContext, useState } from "react";
import { colors } from "../utils/colors";
export const ColorsContext = createContext();

export default function ColorProvider({ children }) {
  const [mode, setMode] = useState("dark");
  const theme = colors[mode];
  return (
    <ColorsContext.Provider value={{ mode, setMode, theme }}>
      {children}
    </ColorsContext.Provider>
  );
}
export const useColors = () => {
  return useContext(ColorsContext);
};
