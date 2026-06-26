"use client";

import { useEffect } from "react";
import { useServerInsertedHTML } from "next/navigation";
import { THEME_INIT_SCRIPT, initThemeListeners } from "@/store/theme-store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useServerInsertedHTML(() => (
    <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
  ));

  useEffect(() => {
    return initThemeListeners();
  }, []);

  return <>{children}</>;
}
