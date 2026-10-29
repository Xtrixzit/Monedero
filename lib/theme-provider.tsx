import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colorScheme as nativewindColorScheme, vars } from "nativewind";

import { SchemeColors, type ColorScheme } from "@/constants/theme";

export type ThemePreference = ColorScheme | "system";
type ThemeContextValue = { colorScheme: ColorScheme; themePreference: ThemePreference; setThemePreference: (preference: ThemePreference) => void; setColorScheme: (scheme: ColorScheme) => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_KEY = "alcancia-movil.theme.v1";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>("system");
  const [systemScheme, setSystemScheme] = useState<ColorScheme>(Appearance.getColorScheme() === "light" ? "light" : "dark");
  const colorScheme = themePreference === "system" ? systemScheme : themePreference;
  const applyScheme = useCallback((scheme: ColorScheme) => {
    nativewindColorScheme.set(scheme);
    Appearance.setColorScheme?.(scheme);
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.dataset.theme = scheme;
      root.classList.toggle("dark", scheme === "dark");
      Object.entries(SchemeColors[scheme]).forEach(([token, value]) => root.style.setProperty(`--color-${token}`, value));
    }
  }, []);
  const setThemePreference = useCallback((preference: ThemePreference) => { setThemePreferenceState(preference); AsyncStorage.setItem(THEME_KEY, preference).catch(() => undefined); }, []);
  const setColorScheme = useCallback((scheme: ColorScheme) => setThemePreference(scheme), [setThemePreference]);
  useEffect(() => { AsyncStorage.getItem(THEME_KEY).then((value) => { if (value === "light" || value === "dark" || value === "system") setThemePreferenceState(value); }).catch(() => undefined); }, []);
  useEffect(() => { const subscription = Appearance.addChangeListener(({ colorScheme: next }) => setSystemScheme(next === "light" ? "light" : "dark")); return () => subscription.remove(); }, []);
  useEffect(() => { applyScheme(colorScheme); }, [applyScheme, colorScheme]);
  const themeVariables = useMemo(() => vars({
    "color-primary": SchemeColors[colorScheme].primary,
    "color-background": SchemeColors[colorScheme].background,
    "color-surface": SchemeColors[colorScheme].surface,
    "color-foreground": SchemeColors[colorScheme].foreground,
    "color-muted": SchemeColors[colorScheme].muted,
    "color-border": SchemeColors[colorScheme].border,
    "color-success": SchemeColors[colorScheme].success,
    "color-warning": SchemeColors[colorScheme].warning,
    "color-error": SchemeColors[colorScheme].error,
    "color-onPrimary": SchemeColors[colorScheme].onPrimary,
    "color-income": SchemeColors[colorScheme].income,
    "color-expense": SchemeColors[colorScheme].expense,
    "color-secondary": SchemeColors[colorScheme].secondary,
  }), [colorScheme]);
  const value = useMemo(() => ({ colorScheme, themePreference, setThemePreference, setColorScheme }), [colorScheme, themePreference, setThemePreference, setColorScheme]);
  return <ThemeContext.Provider value={value}><View style={[{ flex: 1 }, themeVariables]}>{children}</View></ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeContext must be used within ThemeProvider");
  return ctx;
}
