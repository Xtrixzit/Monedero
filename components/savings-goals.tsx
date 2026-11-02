import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { GlassSurface } from "@/components/glass";
import { useColors } from "@/hooks/use-colors";
import { formatCurrency, type SavingsGoal, useBudget } from "@/lib/budget-store";

export function SavingsGoals() {
  const colors = useColors();
  const { data, addGoal, updateGoal } = useBudget();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<SavingsGoal | null>(null);
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [amount, setAmount] = useState("");
  const showNew = () => { setSelected(null); setName(""); setTarget(""); setAmount(""); setOpen(true); };
  const showContribution = (goal: SavingsGoal) => { setSelected(goal); setName(goal.name); setTarget(String(goal.target)); setAmount(""); setOpen(true); };
  const save = () => {
    const numericTarget = Number(target.replace(",", "."));
    const contribution = Number(amount.replace(",", ".")) || 0;
    if (!name.trim() || !Number.isFinite(numericTarget) || numericTarget <= 0 || contribution < 0) return;
    if (selected) updateGoal({ ...selected, name: name.trim(), target: numericTarget, saved: Math.min(selected.saved + contribution, numericTarget) });
    else addGoal({ name: name.trim(), target: numericTarget, saved: contribution, color: colors.primary });
    setOpen(false);
  };
  return <View style={styles.wrap}>
    <View style={styles.heading}><View><Text style={[styles.eyebrow, { color: colors.secondary }]}>OBJETIVOS</Text><Text style={[styles.title, { color: colors.text }]}>Metas de ahorro</Text></View><Pressable onPress={showNew} style={[styles.add, { backgroundColor: colors.secondary }]}><MaterialIcons name="add" size={17} color={colors.onPrimary} /><Text style={[styles.addText, { color: colors.onPrimary }]}>Nueva</Text></Pressable></View>
    {!data.goals.length ? <GlassSurface intensity="soft" style={styles.empty}><MaterialIcons name="flag" size={24} color={colors.secondary} /><Text style={[styles.emptyText, { color: colors.muted }]}>Crea una meta y convierte un deseo en un plan visible.</Text></GlassSurface> : data.goals.map((goal) => {
      const progress = Math.min(goal.saved / goal.target, 1);
      return <Pressable key={goal.id} onPress={() => showContribution(goal)}><GlassSurface intensity="soft" style={styles.card}><View style={styles.cardTop}><View style={[styles.icon, { backgroundColor: `${goal.color}22` }]}><MaterialIcons name="savings" size={19} color={goal.color} /></View><View style={styles.copy}><Text style={[styles.goalName, { color: colors.text }]}>{goal.name}</Text><Text style={[styles.meta, { color: colors.muted }]}>{formatCurrency(goal.saved)} de {formatCurrency(goal.target)}</Text></View><Text style={[styles.percent, { color: goal.color }]}>{Math.round(progress * 100)}%</Text></View><View style={[styles.track, { backgroundColor: colors.border }]}><View style={[styles.fill, { width: `${progress * 100}%`, backgroundColor: goal.color }]} /></View><Text style={[styles.hint, { color: colors.muted }]}>Toca para sumar un aporte</Text></GlassSurface></Pressable>;
    })}
    <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}><View style={styles.backdrop}><View style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}><View style={styles.modalHeader}><View><Text style={[styles.eyebrow, { color: colors.secondary }]}>{selected ? "APORTE" : "NUEVA META"}</Text><Text style={[styles.modalTitle, { color: colors.text }]}>{selected ? selected.name : "Dale nombre a tu objetivo"}</Text></View><Pressable onPress={() => setOpen(false)}><MaterialIcons name="close" size={22} color={colors.muted} /></Pressable></View>{!selected ? <TextInput value={name} onChangeText={setName} placeholder="Ej. Viaje, fondo de emergencia" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text, borderColor: colors.border }]} /> : null}<TextInput value={target} onChangeText={setTarget} keyboardType="decimal-pad" placeholder="Meta total · $0" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text, borderColor: colors.border }]} />{selected ? <TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="Aporte de hoy · $0" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text, borderColor: colors.border }]} /> : null}<Pressable onPress={save} style={[styles.save, { backgroundColor: colors.secondary }]}><Text style={[styles.saveText, { color: colors.onPrimary }]}>{selected ? "Sumar aporte" : "Crear meta"}</Text></Pressable></View></View></Modal>
  </View>;
}

const styles = StyleSheet.create({ wrap: { marginBottom: 18 }, heading: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10 }, eyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.4 }, title: { fontSize: 20, fontWeight: "900", marginTop: 3 }, add: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12 }, addText: { fontSize: 12, fontWeight: "900" }, empty: { padding: 16, flexDirection: "row", alignItems: "center", gap: 10 }, emptyText: { flex: 1, fontSize: 13, lineHeight: 18 }, card: { padding: 14, marginBottom: 9 }, cardTop: { flexDirection: "row", alignItems: "center", gap: 10 }, icon: { width: 38, height: 38, borderRadius: 14, alignItems: "center", justifyContent: "center" }, copy: { flex: 1 }, goalName: { fontSize: 14, fontWeight: "900" }, meta: { fontSize: 11, marginTop: 3 }, percent: { fontSize: 18, fontWeight: "900" }, track: { height: 8, borderRadius: 99, overflow: "hidden", marginTop: 13 }, fill: { height: "100%", borderRadius: 99 }, hint: { fontSize: 10, marginTop: 7 }, backdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.38)" }, sheet: { borderTopLeftRadius: 30, borderTopRightRadius: 30, borderWidth: 1, padding: 20, gap: 11 }, modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }, modalTitle: { fontSize: 20, fontWeight: "900", marginTop: 3 }, input: { height: 50, borderWidth: 1, borderRadius: 17, paddingHorizontal: 14, fontSize: 14 }, save: { borderRadius: 999, alignItems: "center", paddingVertical: 14, marginTop: 3 }, saveText: { fontSize: 13, fontWeight: "900" } });
