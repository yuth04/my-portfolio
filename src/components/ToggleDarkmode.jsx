
import { useEffect, useState } from "react";
import { FiMoon, FiSun, FiMonitor } from "react-icons/fi";

const ToggleDarkmode = ({ isHero = false }) => {
  const [theme, setTheme] = useState("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "system";
    setTheme(savedTheme);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;

    const resolvedTheme =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    root.classList.toggle("dark", resolvedTheme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted || theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTheme = (event) => {
      document.documentElement.classList.toggle("dark", event.matches);
    };

    media.addEventListener("change", updateTheme);

    return () => media.removeEventListener("change", updateTheme);
  }, [theme, mounted]);

  const options = [
    { mode: "light", icon: <FiSun size={14} />, label: "Light mode" },
    { mode: "dark", icon: <FiMoon size={14} />, label: "Dark mode" },
    { mode: "system", icon: <FiMonitor size={14} />, label: "System theme" },
  ];

  return (
    <div
      className={`flex items-center gap-1 p-1 rounded-xl border backdrop-blur-sm transition-all ${
        isHero
          ? "border-white/25 bg-white/10 text-white"
          : "border-violet-200 bg-white/70 text-slate-800 dark:border-zinc-800 dark:bg-zinc-900/80"
      }`}
    >
      {options.map(({ mode, icon, label }) => {
        const isActive = mounted && theme === mode;

        return (
          <button
            key={mode}
            type="button"
            onClick={() => setTheme(mode)}
            aria-label={label}
            aria-pressed={isActive}
            title={label}
            className={`p-1.5 rounded-lg transition-all ${
              isActive
                ? "bg-violet-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
            }`}
          >
            {icon}
          </button>
        );
      })}
    </div>
  );
};

export default ToggleDarkmode;
