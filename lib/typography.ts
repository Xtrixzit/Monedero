import { Platform, Text, TextInput } from "react-native";

export const CYBER_FONT = Platform.select({
  ios: "Menlo",
  android: "monospace",
  default: "monospace",
}) ?? "monospace";

export const HACKER_FONT = CYBER_FONT;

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
