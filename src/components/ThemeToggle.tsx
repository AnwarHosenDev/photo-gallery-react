import { useTheme } from "../hooks/useTheme";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-10 h-10 inline-flex items-center justify-center rounded-full bg-tertiary text-text-primary hover:bg-secondary transition-colors duration-300 shadow-md hover:shadow-lg"
      aria-label="Toggle theme"
      title="Toggle Theme"
    >
      <div className="relative w-6 h-6">
        {/* Sun icon - visible in light mode */}
        <Sun
          size={24}
          className={`absolute inset-0 transition-all duration-300 ${
            theme === "light"
              ? "opacity-100 rotate-0 scale-100"
              : "opacity-0 rotate-90 scale-50"
          }`}
        />
        {/* Moon icon - visible in dark mode */}
        <Moon
          size={24}
          className={`absolute inset-0 transition-all duration-300 ${
            theme === "dark"
              ? "opacity-100 rotate-0 scale-100"
              : "opacity-0 -rotate-90 scale-50"
          }`}
        />
      </div>
    </button>
  );
};
