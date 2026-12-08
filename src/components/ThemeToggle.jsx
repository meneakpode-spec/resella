
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "../context/themecontext";

function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <div className="theme-toggle" aria-label="Choose appearance">
      <button
        type="button"
        className={mode === "light" ? "selected" : ""}
        onClick={() => setMode("light")}
        title="Light mode"
        aria-label="Light mode"
        aria-pressed={mode === "light"}
      >
        <Sun size={17} />
      </button>

      <button
        type="button"
        className={mode === "dark" ? "selected" : ""}
        onClick={() => setMode("dark")}
        title="Dark mode"
        aria-label="Dark mode"
        aria-pressed={mode === "dark"}
      >
        <Moon size={17} />
      </button>

      <button
        type="button"
        className={mode === "system" ? "selected" : ""}
        onClick={() => setMode("system")}
        title="System mode"
        aria-label="System mode"
        aria-pressed={mode === "system"}
      >
        <Monitor size={17} />
      </button>
    </div>
  );
}

export default ThemeToggle;
