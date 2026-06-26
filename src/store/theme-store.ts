import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Theme = "light" | "dark" | "system";

const STORAGE_KEY = "theme-storage";

function resolveTheme(theme: Theme): "light" | "dark" {
  if (theme === "system") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  return theme;
}

function applyThemeToDocument(theme: Theme) {
  const resolved = resolveTheme(theme);
  document.documentElement.classList.toggle("dark", resolved === "dark");
  return resolved;
}

export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${STORAGE_KEY}");var t="system";if(s){var p=JSON.parse(s);t=(p.state&&p.state.theme)||"system"}var d=document.documentElement;var dark=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);d.classList.toggle("dark",dark)}catch(e){}})();`;

interface ThemeState {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "system",
      resolvedTheme: "light",
      setTheme: (theme) => {
        const resolved = applyThemeToDocument(theme);
        set({ theme, resolvedTheme: resolved });
      },
    }),
    {
      name: STORAGE_KEY,
      onRehydrateStorage: () => (state) => {
        if (state) {
          const resolved = applyThemeToDocument(state.theme);
          state.resolvedTheme = resolved;
        }
      },
    }
  )
);

export function initThemeListeners() {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => {
    const { theme } = useThemeStore.getState();
    if (theme === "system") {
      const resolved = applyThemeToDocument("system");
      useThemeStore.setState({ resolvedTheme: resolved });
    }
  };
  media.addEventListener("change", handler);
  applyThemeToDocument(useThemeStore.getState().theme);
  return () => media.removeEventListener("change", handler);
}

/** Drop-in replacement for next-themes useTheme hook */
export function useTheme() {
  const theme = useThemeStore((s) => s.theme);
  const resolvedTheme = useThemeStore((s) => s.resolvedTheme);
  const setTheme = useThemeStore((s) => s.setTheme);
  return { theme, resolvedTheme, setTheme };
}
