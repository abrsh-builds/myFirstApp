import { createContext, useContext, useState } from "react";
import {
  darkStatusBar,
  lightStatusBar,
  lightTheme,
  darkTheme,
} from "../utils/colors";
export const ColorsContext = createContext();

export default function ColorProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };
  const colors = isDark ? darkTheme : lightTheme;
  const statusBarStyle = isDark ? lightStatusBar : darkStatusBar;
  return (
    <ColorsContext.Provider
      value={{ isDark, setIsDark, toggleTheme, colors, statusBarStyle }}
    >
      {children}
    </ColorsContext.Provider>
  );
}
export const useColors = () => {
  const context = useContext(ColorsContext);
  if (!context) {
    throw new Error("useColors must be used within a context provider ");
  }
  return context;
};
