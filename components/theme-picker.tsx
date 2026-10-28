import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { useThemeContext, type ThemePreference } from "@/lib/theme-provider";
import { useColors } from "@/hooks/use-colors";

const OPTIONS: { value: ThemePreference; label: string; body: string; icon: keyof typeof MaterialIcons.glyphMap }[] = [
  { value: "system", label: "Automático", body: "Sigue el tema de tu dispositivo", icon: "brightness-auto" },
  { value: "light", label: "Claro", body: "Fondo blanco y luminoso", icon: "light-mode" },
  { value: "dark", label: "Oscuro", body: "Fondo negro y contraste neón", icon: "dark-mode" },
];

export function ThemePicker() {
  const colors = useColors();
  const { themePreference, setThemePreference } = useThemeContext();
  const [visible, setVisible] = React.useState(false);
  return (
    <>
      <Pressable onPress={() => setVisible(true)} style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }]}><MaterialIcons name={themePreference === "light" ? "light-mode" : themePreference === "dark" ? "dark-mode" : "brightness-auto"} size={19} color={colors.primary} /></Pressable>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
        <Pressable style={styles.backdrop} onPress={() => setVisible(false)}>
          <Pressable style={[styles.sheet, { backgroundColor: colors.background, borderColor: colors.border }]} onPress={(event) => event.stopPropagation()}>
            <View style={styles.handle} />
            <Text style={[styles.eyebrow, { color: colors.primary }]}>APARIENCIA</Text>
            <Text style={[styles.title, { color: colors.text }]}>Elige tu ambiente</Text>
            <Text style={[styles.subtitle, { color: colors.muted }]}>Personaliza cómo se ve tu dinero.</Text>
            <View style={styles.options}>{OPTIONS.map((option) => {
              const active = option.value === themePreference;
              return <Pressable key={option.value} onPress={() => { setThemePreference(option.value); setVisible(false); }} style={[styles.option, { backgroundColor: colors.surface, borderColor: active ? colors.primary : colors.border }]}><View style={[styles.optionIcon, { backgroundColor: active ? `${colors.primary}22` : `${colors.muted}16` }]}><MaterialIcons name={option.icon} size={20} color={active ? colors.primary : colors.muted} /></View><View style={styles.copy}><Text style={[styles.label, { color: colors.text }]}>{option.label}</Text><Text style={[styles.body, { color: colors.muted }]}>{option.body}</Text></View>{active ? <MaterialIcons name="check-circle" size={20} color={colors.primary} /> : null}</Pressable>;
            })}</View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  button: { width: 42, height: 42, borderRadius: 15, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  backdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(4,7,18,0.55)" },
  sheet: { borderTopLeftRadius: 30, borderTopRightRadius: 30, borderWidth: 1, paddingHorizontal: 20, paddingTop: 11, paddingBottom: 30 },
  handle: { width: 38, height: 4, borderRadius: 3, backgroundColor: "rgba(128,140,170,0.45)", alignSelf: "center", marginBottom: 22 },
  eyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.4, marginBottom: 5 },
  title: { fontSize: 25, fontWeight: "900", letterSpacing: -0.8 },
  subtitle: { fontSize: 13, marginTop: 5, marginBottom: 18 },
  options: { gap: 10 },
  option: { minHeight: 66, borderRadius: 18, borderWidth: 1, flexDirection: "row", alignItems: "center", padding: 11, gap: 11 },
  optionIcon: { width: 40, height: 40, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  copy: { flex: 1 },
  label: { fontSize: 14, fontWeight: "800" },
  body: { fontSize: 11, marginTop: 3 },
});
