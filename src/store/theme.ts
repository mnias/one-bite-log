import { create } from "zustand";
import { combine, devtools, persist } from "zustand/middleware";
import type { Theme } from "@/types";
import { use } from "react";

type State = {
  theme: Theme;
};

const initialState: State = {
  theme: "light",
};

const useThemeStore = create(
  devtools(
    persist(
      combine(initialState, (set) => ({
        actions: {
          setTheme: (theme: Theme) => {
            const htmlTag = document.documentElement;
            htmlTag.classList.remove("dark", "light");

            if (theme === "system") {
              const isDarkMode = window.matchMedia(
                `(prefers-color-scheme: dark)`,
              ).matches;

              htmlTag.classList.add(isDarkMode ? "dark" : "light");
            } else {
              htmlTag.classList.add(theme);
            }

            set({ theme });
          },
        },
      })),
      {
        name: "theme-store",
        partialize: (store) => ({
          theme: store.theme,
        }),
      },
    ),
    { name: "theme store" },
  ),
);

export const useTheme = () => {
  const theme = useThemeStore((store) => store.theme);
  return theme;
};

export const useSetTheme = () => {
  const setTheme = useThemeStore((store) => store.actions.setTheme);
  return setTheme;
};
