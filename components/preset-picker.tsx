import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/use-colors";
import { useThemeContext } from "@/lib/theme-provider";
import { THEME_PRESETS, type ThemePreset } from "@/lib/theme-presets";

const OPTIONS = Object.entries(THEME_PRESETS) as [ThemePreset, (typeof THEME_PRESETS)[ThemePreset]][];

export function PresetPicker() {
  const colors = useColors();
  const { themePreset, setThemePreset } = useThemeContext();
  const [visible, setVisible] = React.useState(false);
  const active = THEME_PRESETS[themePreset];
  return <>
    <Pressable onPress={() => setVisible(true)} style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }]}><View style={[styles.dot, { backgroundColor: colors.primary }]} /><MaterialIcons name="tune" size={17} color={colors.primary} /></Pressable>
    <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
      <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
        <Pressable style={[styles.sheet, { backgroundColor: colors.background, borderColor: colors.border }]} onPress={(event) => event.stopPropagation()}>
          <View style={styles.handle} />
          <Text style={[styles.eyebrow, { color: colors.primary }]}>IDENTIDAD // PALETA</Text>
          <Text style={[styles.title, { color: colors.text }]}>Elige tu universo</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Cambia color, tipografía y escenario. Botones y animaciones permanecen iguales.</Text>
          <View style={styles.options}>{OPTIONS.map(([value, option]) => {
            const selected = value === themePreset;
            return <Pressable key={value} onPress={() => { setThemePreset(value); setVisible(false); }} style={[styles.option, { backgroundColor: colors.surface, borderColor: selected ? colors.primary : colors.border }]}>
              <View style={[styles.preview, { backgroundColor: option.dark.background, borderColor: option.dark.primary }]}><View style={[styles.previewLine, { backgroundColor: option.dark.primary }]} /><View style={[styles.previewDot, { backgroundColor: option.dark.error }]} /><View style={[styles.previewLineSmall, { backgroundColor: option.dark.secondary }]} /></View>
              <View style={styles.copy}><Text style={[styles.label, { color: colors.text }]}>{option.label}</Text><Text style={[styles.body, { color: colors.muted }]}>{option.body}</Text></View>{selected ? <MaterialIcons name="check-circle" size={20} color={colors.primary} /> : null}
            </Pressable>;
          })}</View>
          <Text style={[styles.active, { color: colors.primary }]}>ACTIVO · {active.label.toUpperCase()}</Text>
        </Pressable>
      </Pressable>
    </Modal>
  </>;
}

const styles = StyleSheet.create({ button: { height: 42, minWidth: 66, borderRadius: 15, borderWidth: 1, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 7 }, dot: { width: 9, height: 9, borderRadius: 5 }, backdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(4,7,18,0.62)" }, sheet: { maxHeight: "88%", borderTopLeftRadius: 30, borderTopRightRadius: 30, borderWidth: 1, paddingHorizontal: 20, paddingTop: 11, paddingBottom: 30 }, handle: { width: 38, height: 4, borderRadius: 3, backgroundColor: "rgba(128,140,170,0.45)", alignSelf: "center", marginBottom: 22 }, eyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.4, marginBottom: 5 }, title: { fontSize: 25, fontWeight: "900", letterSpacing: -0.8 }, subtitle: { fontSize: 13, lineHeight: 18, marginTop: 5, marginBottom: 18 }, options: { gap: 9 }, option: { minHeight: 62, borderRadius: 18, borderWidth: 1, flexDirection: "row", alignItems: "center", padding: 9, gap: 10 }, preview: { width: 48, height: 42, borderRadius: 12, borderWidth: 1, padding: 8, justifyContent: "center", gap: 5 }, previewLine: { width: 25, height: 4, borderRadius: 3 }, previewLineSmall: { width: 18, height: 3, borderRadius: 3 }, previewDot: { position: "absolute", right: 7, top: 7, width: 6, height: 6, borderRadius: 4 }, copy: { flex: 1 }, label: { fontSize: 13, fontWeight: "900" }, body: { fontSize: 10, lineHeight: 14, marginTop: 2 }, active: { fontSize: 9, fontWeight: "900", letterSpacing: 1.1, marginTop: 17, textAlign: "center" } });
