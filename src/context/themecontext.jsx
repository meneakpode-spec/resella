
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem("resella-theme") || "system";
  });

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function updateTheme() {
      const selectedTheme =
        mode === "system"
          ? mediaQuery.matches ? "dark" : "light"
          : mode;

      setTheme(selectedTheme);

      document.documentElement.setAttribute(
        "data-theme",
        selectedTheme
      );

      document.documentElement.style.colorScheme = selectedTheme;
    }

    updateTheme();

    mediaQuery.addEventListener("change", updateTheme);

    return () => {
      mediaQuery.removeEventListener("change", updateTheme);
    };
  }, [mode]);

  useEffect(() => {
    localStorage.setItem("resella-theme", mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
