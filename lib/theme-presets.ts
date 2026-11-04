import type { ColorScheme } from "@/constants/theme";

export type ThemePreset = "cyberpunk" | "ugly" | "watchdogs" | "synthwave" | "matrix";

type PresetTokens = {
  primary: string;
  onPrimary: string;
  background: string;
  surface: string;
  foreground: string;
  muted: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  income: string;
  expense: string;
  secondary: string;
};

export type ThemePresetDefinition = {
  label: string;
  body: string;
  icon: string;
  font: "cyber" | "graffiti" | "urban" | "synth" | "terminal";
  scene: "cyberpunk" | "ugly" | "watchdogs" | "synthwave" | "matrix";
  light: PresetTokens;
  dark: PresetTokens;
};

export const THEME_PRESETS: Record<ThemePreset, ThemePresetDefinition> = {
  cyberpunk: {
    label: "Tokyo Cyberpunk",
    body: "Cian eléctrico, violeta y rosa glitch",
    icon: "bolt",
    font: "cyber",
    scene: "cyberpunk",
    light: { primary: "#007F9E", onPrimary: "#FFFFFF", background: "#F6F5FA", surface: "rgba(247,244,255,0.94)", foreground: "#11101A", muted: "#686477", border: "rgba(0,127,158,0.28)", success: "#6F2BCA", warning: "#D97706", error: "#D81B78", income: "#2457D6", expense: "#D81B78", secondary: "#6530C9" },
    dark: { primary: "#00F0FF", onPrimary: "#070711", background: "#070711", surface: "rgba(14,10,32,0.93)", foreground: "#FFFFFF", muted: "#B9B2D0", border: "rgba(0,240,255,0.25)", success: "#B45CFF", warning: "#FFB52E", error: "#FF3BBE", income: "#63A4FF", expense: "#FF3BBE", secondary: "#B46CFF" },
  },
  ugly: {
    label: "Ugly Cash",
    body: "Lima ácida, naranja y trazos de sticker",
    icon: "local-atm",
    font: "graffiti",
    scene: "ugly",
    light: { primary: "#C90062", onPrimary: "#FFFFFF", background: "#FFF8E8", surface: "rgba(255,252,239,0.95)", foreground: "#17100D", muted: "#79635A", border: "rgba(201,0,98,0.25)", success: "#7E9B00", warning: "#E87500", error: "#C90062", income: "#006E8A", expense: "#C90062", secondary: "#EE3F00" },
    dark: { primary: "#D7FF00", onPrimary: "#141900", background: "#101207", surface: "rgba(26,30,8,0.94)", foreground: "#FAFFE7", muted: "#C0C78B", border: "rgba(215,255,0,0.28)", success: "#D7FF00", warning: "#FF8A00", error: "#FF3D8D", income: "#41D9FF", expense: "#FF3D8D", secondary: "#FF6B00" },
  },
  watchdogs: {
    label: "Watch Dogs Urbano",
    body: "Azul vigilancia, rojo alerta y ciudad conectada",
    icon: "security",
    font: "urban",
    scene: "watchdogs",
    light: { primary: "#174A8B", onPrimary: "#FFFFFF", background: "#EEF2F4", surface: "rgba(249,251,252,0.94)", foreground: "#111820", muted: "#62707A", border: "rgba(23,74,139,0.25)", success: "#168A70", warning: "#D58A00", error: "#C62E3E", income: "#0B7894", expense: "#C62E3E", secondary: "#344C68" },
    dark: { primary: "#20B9FF", onPrimary: "#04131C", background: "#071018", surface: "rgba(9,24,36,0.94)", foreground: "#E8F7FF", muted: "#8BA7B8", border: "rgba(32,185,255,0.27)", success: "#00D7A0", warning: "#FFB42E", error: "#FF4054", income: "#20B9FF", expense: "#FF4054", secondary: "#7394B3" },
  },
  synthwave: {
    label: "Synthwave 2088",
    body: "Fucsia, púrpura y horizonte solar",
    icon: "nights-stay",
    font: "synth",
    scene: "synthwave",
    light: { primary: "#9B2BBA", onPrimary: "#FFFFFF", background: "#FFF4FB", surface: "rgba(255,248,254,0.94)", foreground: "#211127", muted: "#856B8B", border: "rgba(155,43,186,0.25)", success: "#D23ACD", warning: "#E98818", error: "#E32D72", income: "#5D5BDB", expense: "#E32D72", secondary: "#F04D9A" },
    dark: { primary: "#FF4DDB", onPrimary: "#23001D", background: "#15091D", surface: "rgba(36,11,48,0.94)", foreground: "#FFF2FF", muted: "#C5A8C9", border: "rgba(255,77,219,0.28)", success: "#C36BFF", warning: "#FFB52E", error: "#FF5E91", income: "#5EE7FF", expense: "#FF5E91", secondary: "#986BFF" },
  },
  matrix: {
    label: "Matrix Terminal",
    body: "Verde código, negro AMOLED y terminal pura",
    icon: "terminal",
    font: "terminal",
    scene: "matrix",
    light: { primary: "#168345", onPrimary: "#FFFFFF", background: "#F2F8F1", surface: "rgba(247,255,247,0.94)", foreground: "#07130A", muted: "#607366", border: "rgba(22,131,69,0.25)", success: "#168345", warning: "#B87500", error: "#BD3150", income: "#147B9B", expense: "#BD3150", secondary: "#3F8654" },
    dark: { primary: "#39FF88", onPrimary: "#001108", background: "#020604", surface: "rgba(4,20,10,0.94)", foreground: "#DEFFE8", muted: "#88B597", border: "rgba(57,255,136,0.25)", success: "#39FF88", warning: "#FFCA4B", error: "#FF5572", income: "#49D9FF", expense: "#FF5572", secondary: "#8AFFB0" },
  },
};

export function getPresetTokens(preset: ThemePreset, scheme: ColorScheme) {
  return THEME_PRESETS[preset][scheme];
}
