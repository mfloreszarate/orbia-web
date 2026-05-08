import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { AppRouter } from "./router/AppRouter";

const THEME_STORAGE_KEY = "orbia-theme";

function getInitialDarkMode() {
  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

  if (storedTheme === "dark") {
    return true;
  }

  if (storedTheme === "light") {
    return false;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function App() {
  const [isDarkMode, setIsDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <AppShell isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((current) => !current)}>
        <AppRouter />
      </AppShell>
    </BrowserRouter>
  );
}
