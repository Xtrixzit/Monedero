import { type ColorScheme, type ThemeColorPalette } from "@/constants/theme";
import { useColorScheme } from "./use-color-scheme";
import { useThemeContext } from "@/lib/theme-provider";
import { getPresetTokens } from "@/lib/theme-presets";

/**
 * Returns the current theme's color palette.
 * Usage: const colors = useColors(); then colors.text, colors.background, etc.
 */
export function useColors(colorSchemeOverride?: ColorScheme): ThemeColorPalette {
  const colorSchema = useColorScheme();
  const { themePreset } = useThemeContext();
  const scheme = (colorSchemeOverride ?? colorSchema ?? "light") as ColorScheme;
  const tokens = getPresetTokens(themePreset, scheme);
  return { ...tokens, text: tokens.foreground, background: tokens.background, tint: tokens.primary, icon: tokens.muted, tabIconDefault: tokens.muted, tabIconSelected: tokens.primary } as ThemeColorPalette;
}
