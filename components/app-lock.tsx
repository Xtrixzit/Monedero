import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useAccount } from "@/lib/account-store";
import { useColors } from "@/hooks/use-colors";
import { BrandMark } from "@/components/brand-mark";
import { CyberpunkBackdrop } from "@/components/cyberpunk-backdrop";

export function AppLock() {
  const colors = useColors();
  const { ready, hasPin, isUnlocked, profile, unlock } = useAccount();
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  if (!ready || !hasPin || isUnlocked) return null;
  const submit = async () => { const ok = await unlock(pin); if (!ok) { setError(true); setPin(""); } };
  return <View style={[styles.overlay, { backgroundColor: colors.background }]}>
    <CyberpunkBackdrop />
    <View style={[styles.logo, { backgroundColor: colors.surface, borderColor: colors.primary, borderWidth: 1 }]}><BrandMark size={48} color={colors.primary} ink={colors.text} /></View>
    <Text style={[styles.kicker, { color: colors.primary }]}>VAULT://LOCAL · ALCANCÍA MÓVIL</Text>
    <Text style={[styles.title, { color: colors.text }]}>Tu dinero está protegido</Text>
    <Text style={[styles.subtitle, { color: colors.muted }]}>Introduce tu PIN para continuar{profile?.name ? `, ${profile.name}` : ""}.</Text>
    <TextInput autoFocus value={pin} onChangeText={(value) => { setError(false); setPin(value.replace(/\D/g, "").slice(0, 6)); }} keyboardType="number-pad" secureTextEntry maxLength={6} placeholder="••••" placeholderTextColor={colors.muted} style={[styles.pin, { color: colors.text, borderColor: error ? colors.error : colors.border, backgroundColor: colors.surface }]} onSubmitEditing={submit} />
    {error ? <Text style={[styles.error, { color: colors.error }]}>PIN incorrecto. Inténtalo de nuevo.</Text> : null}
    <Pressable onPress={submit} style={({ pressed }) => [styles.button, { backgroundColor: colors.primary, transform: [{ scale: pressed ? 0.97 : 1 }] }]}><Text style={[styles.buttonText, { color: colors.onPrimary }]}>Desbloquear</Text><MaterialIcons name="arrow-forward" size={19} color={colors.onPrimary} /></Pressable>
  </View>;
}
const styles = StyleSheet.create({ overlay: { ...StyleSheet.absoluteFill, zIndex: 100, alignItems: "center", justifyContent: "center", padding: 28 }, logo: { width: 66, height: 66, borderRadius: 22, alignItems: "center", justifyContent: "center", marginBottom: 18 }, kicker: { fontSize: 10, fontWeight: "900", letterSpacing: 1.6, marginBottom: 7 }, title: { fontSize: 27, fontWeight: "900", textAlign: "center", letterSpacing: -0.8 }, subtitle: { fontSize: 14, lineHeight: 21, textAlign: "center", marginTop: 9, marginBottom: 22, maxWidth: 320 }, pin: { width: 180, height: 58, borderRadius: 19, borderWidth: 1, textAlign: "center", fontSize: 25, fontWeight: "900", letterSpacing: 8 }, error: { fontSize: 12, fontWeight: "700", marginTop: 9 }, button: { marginTop: 22, minWidth: 180, paddingVertical: 15, paddingHorizontal: 22, borderRadius: 999, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 }, buttonText: { fontSize: 14, fontWeight: "900" } });
