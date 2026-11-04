import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Appearance, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colorScheme as nativewindColorScheme, vars } from "nativewind";

import { SchemeColors, type ColorScheme } from "@/constants/theme";
import { getPresetTokens, THEME_PRESETS, type ThemePreset } from "@/lib/theme-presets";
import { applyPresetTypography } from "@/lib/typography";

export type ThemePreference = ColorScheme | "system";
type ThemeContextValue = { colorScheme: ColorScheme; themePreference: ThemePreference; themePreset: ThemePreset; setThemePreference: (preference: ThemePreference) => void; setColorScheme: (scheme: ColorScheme) => void; setThemePreset: (preset: ThemePreset) => void };
const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_KEY = "alcancia-movil.theme.v1";
const PRESET_KEY = "alcancia-movil.preset.v1";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>("system");
  const [themePreset, setThemePresetState] = useState<ThemePreset>("cyberpunk");
  const [systemScheme, setSystemScheme] = useState<ColorScheme>(Appearance.getColorScheme() === "light" ? "light" : "dark");
  const colorScheme = themePreference === "system" ? systemScheme : themePreference;
  const applyScheme = useCallback((scheme: ColorScheme, preset: ThemePreset) => {
    const tokens = getPresetTokens(preset, scheme);
    nativewindColorScheme.set(scheme);
    Appearance.setColorScheme?.(scheme);
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.dataset.theme = scheme;
      root.classList.toggle("dark", scheme === "dark");
      Object.entries(tokens).forEach(([token, value]) => root.style.setProperty(`--color-${token}`, value));
      root.dataset.preset = preset;
      root.style.setProperty("--font-cyber", preset === "watchdogs" ? "'Arial Narrow', 'Trebuchet MS', sans-serif" : preset === "synthwave" ? "'Courier New', monospace" : preset === "ugly" ? "'Arial Black', Impact, sans-serif" : preset === "matrix" ? "'Courier New', monospace" : "'Courier New', monospace");
    }
    applyPresetTypography(preset);
  }, []);
  const setThemePreference = useCallback((preference: ThemePreference) => { setThemePreferenceState(preference); AsyncStorage.setItem(THEME_KEY, preference).catch(() => undefined); }, []);
  const setColorScheme = useCallback((scheme: ColorScheme) => setThemePreference(scheme), [setThemePreference]);
  const setThemePreset = useCallback((preset: ThemePreset) => { setThemePresetState(preset); AsyncStorage.setItem(PRESET_KEY, preset).catch(() => undefined); }, []);
  useEffect(() => { Promise.all([AsyncStorage.getItem(THEME_KEY), AsyncStorage.getItem(PRESET_KEY)]).then(([scheme, preset]) => { if (scheme === "light" || scheme === "dark" || scheme === "system") setThemePreferenceState(scheme); if (preset && preset in THEME_PRESETS) setThemePresetState(preset as ThemePreset); }).catch(() => undefined); }, []);
  useEffect(() => { const subscription = Appearance.addChangeListener(({ colorScheme: next }) => setSystemScheme(next === "light" ? "light" : "dark")); return () => subscription.remove(); }, []);
  useEffect(() => { applyScheme(colorScheme, themePreset); }, [applyScheme, colorScheme, themePreset]);
  const activeTokens = getPresetTokens(themePreset, colorScheme);
  const themeVariables = useMemo(() => vars({
    "color-primary": activeTokens.primary, "color-background": activeTokens.background, "color-surface": activeTokens.surface, "color-foreground": activeTokens.foreground, "color-muted": activeTokens.muted, "color-border": activeTokens.border, "color-success": activeTokens.success, "color-warning": activeTokens.warning, "color-error": activeTokens.error, "color-onPrimary": activeTokens.onPrimary, "color-income": activeTokens.income, "color-expense": activeTokens.expense, "color-secondary": activeTokens.secondary,
  }), [activeTokens]);
  const value = useMemo(() => ({ colorScheme, themePreference, themePreset, setThemePreference, setColorScheme, setThemePreset }), [colorScheme, themePreference, themePreset, setThemePreference, setColorScheme, setThemePreset]);
  return <ThemeContext.Provider value={value}><View style={[{ flex: 1 }, themeVariables]}>{children}</View></ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeContext must be used within ThemeProvider");
  return ctx;
}
