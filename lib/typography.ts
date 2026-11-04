import { Platform, Text, TextInput } from "react-native";
import type { ThemePreset } from "@/lib/theme-presets";

export const CYBER_FONT = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
}) ?? "monospace";

export const HACKER_FONT = CYBER_FONT;

const PRESET_FONTS: Record<ThemePreset, string> = {
  cyberpunk: Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" }) ?? "monospace",
  ugly: Platform.select({ ios: "Arial Rounded MT Bold", android: "sans-serif-black", default: "Impact, Arial Black, sans-serif" }) ?? "sans-serif-black",
  watchdogs: Platform.select({ ios: "Avenir Next Condensed", android: "sans-serif-condensed", default: "Arial Narrow, Trebuchet MS, sans-serif" }) ?? "sans-serif-condensed",
  synthwave: Platform.select({ ios: "Courier New", android: "monospace", default: "Courier New, monospace" }) ?? "monospace",
  matrix: Platform.select({ ios: "Menlo", android: "monospace", default: "monospace" }) ?? "monospace",
};

export function applyPresetTypography(preset: ThemePreset) {
  const fontFamily = PRESET_FONTS[preset];
  textHost.defaultProps = { ...textHost.defaultProps, style: [{ fontFamily }, textHost.defaultProps?.style] };
  inputHost.defaultProps = { ...inputHost.defaultProps, style: [{ fontFamily }, inputHost.defaultProps?.style] };
}

// React Native hereda el estilo por defecto de los componentes host. Esto mantiene
// la tipografía terminal en textos y campos sin reemplazar cada pantalla a mano.
const textHost = Text as typeof Text & { defaultProps?: Record<string, unknown> };
const inputHost = TextInput as typeof TextInput & { defaultProps?: Record<string, unknown> };

textHost.defaultProps = {
  ...textHost.defaultProps,
  style: [{ fontFamily: CYBER_FONT }, textHost.defaultProps?.style],
};

inputHost.defaultProps = {
  ...inputHost.defaultProps,
  style: [{ fontFamily: CYBER_FONT }, inputHost.defaultProps?.style],
};
