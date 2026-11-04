import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMemo, useState } from "react";
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Card, MonthSwitcher, SectionTitle } from "@/components/budget";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { EXPENSE_CATEGORIES, formatCurrency, getCategoryRows, monthKey, monthLabel, shiftMonth, type CategoryRow, useBudget } from "@/lib/budget-store";

export default function BudgetsScreen() {
  const colors = useColors();
  const { data, upsertBudget } = useBudget();
  const [month, setMonth] = useState(monthKey());
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const rows = useMemo(() => getCategoryRows(data, month), [data, month]);
  const totalLimit = rows.reduce((sum, row) => sum + row.limit, 0);
  const totalSpent = rows.reduce((sum, row) => sum + row.spent, 0);
  const totalRemaining = totalLimit - totalSpent;

  return (
    <ScreenContainer containerClassName="bg-background" safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.headerRow}><View><Text style={[styles.kicker, { color: colors.primary }]}>VAULT // ASIGNACIÓN</Text><Text style={[styles.title, { color: colors.text }]}>Presupuestos</Text></View><View style={[styles.targetIcon, { backgroundColor: `${colors.primary}18` }]}><MaterialIcons name="track-changes" size={22} color={colors.primary} /></View></View>
          <View style={styles.monthLine}><MonthSwitcher month={month} onChange={(direction) => setMonth(shiftMonth(month, direction === "prev" ? -1 : 1))} /><Text style={[styles.monthHint, { color: colors.muted }]}>{monthLabel(month)}</Text></View>

          <Card accent style={styles.totalCard}>
            <View style={styles.totalTop}><View><Text style={[styles.totalLabel, { color: colors.muted }]}>MARGEN DEL MES</Text><Text style={[styles.totalAmount, { color: totalRemaining >= 0 ? colors.primary : colors.expense }]}>{formatCurrency(totalRemaining)}</Text></View><View style={[styles.statusBadge, { backgroundColor: totalRemaining >= 0 ? `${colors.primary}18` : `${colors.expense}18` }]}><Text style={[styles.statusText, { color: totalRemaining >= 0 ? colors.primary : colors.expense }]}>{totalRemaining >= 0 ? "CON MARGEN" : "REVISAR"}</Text></View></View>
            <View style={styles.totalMeta}><Text style={[styles.totalMetaText, { color: colors.muted }]}>{formatCurrency(totalSpent)} gastado</Text><Text style={[styles.totalMetaText, { color: colors.muted }]}>{formatCurrency(totalLimit)} planeado</Text></View><View style={[styles.totalBar, { backgroundColor: `${colors.muted}18` }]}><View style={[styles.totalBarFill, { width: `${totalLimit ? Math.min((totalSpent / totalLimit) * 100, 100) : 0}%`, backgroundColor: totalRemaining >= 0 ? colors.primary : colors.expense }]} /></View>
          </Card>

          <SectionTitle eyebrow="Límites por categoría" title="Dónde poner el foco" />
          <Card style={styles.listCard}>
            {rows.filter((row) => EXPENSE_CATEGORIES.includes(row.category) || row.spent > 0).map((row) => <BudgetEditRow key={row.category} row={row} onPress={() => setEditing(row)} />)}
          </Card>
          <Text style={[styles.helper, { color: colors.muted }]}>Los límites se guardan por mes. Puedes cambiar de mes arriba para planear por adelantado.</Text>
        </View>
      </ScrollView>
      <BudgetModal key={`${editing?.category ?? "none"}-${month}`} month={month} row={editing} visible={Boolean(editing)} onClose={() => setEditing(null)} onSave={(limit) => { if (editing) upsertBudget({ month, category: editing.category, limit }); setEditing(null); }} />
    </ScreenContainer>
  );
}

function BudgetEditRow({ row, onPress }: { row: CategoryRow; onPress: () => void }) {
  const colors = useColors();
  const ratio = row.limit > 0 ? row.spent / row.limit : 0;
  const color = ratio > 1 ? colors.expense : ratio > 0.8 ? colors.warning : colors.primary;
  return <Pressable onPress={onPress} style={styles.budgetItem}>
    <View style={styles.rowTop}><View style={styles.nameWrap}><View style={[styles.dot, { backgroundColor: color }]} /><Text style={[styles.name, { color: colors.text }]}>{row.category}</Text></View><View style={styles.amountWrap}><Text style={[styles.spent, { color: colors.text }]}>{formatCurrency(row.spent)}</Text><Text style={[styles.limit, { color: colors.muted }]}>/ {row.limit ? formatCurrency(row.limit) : "sin límite"}</Text></View><MaterialIcons name="edit" size={17} color={colors.muted} /></View>
    <View style={[styles.track, { backgroundColor: `${colors.muted}18` }]}><View style={[styles.fill, { width: `${Math.max(Math.min(ratio * 100, 100), row.spent ? 3 : 0)}%`, backgroundColor: color }]} /></View>
    <View style={styles.rowBottom}><Text style={[styles.status, { color }]}>{row.limit === 0 ? "Define un límite" : row.remaining < 0 ? `${formatCurrency(Math.abs(row.remaining))} por encima` : `${formatCurrency(row.remaining)} disponible`}</Text><Text style={[styles.percent, { color: colors.muted }]}>{row.limit ? `${row.percentage}%` : "—"}</Text></View>
  </Pressable>;
}

function BudgetModal({ month, row, visible, onClose, onSave }: { month: string; row: CategoryRow | null; visible: boolean; onClose: () => void; onSave: (limit: number) => void }) {
  const colors = useColors();
  const [value, setValue] = useState(row?.limit ? String(row.limit) : "");
  const save = () => {
    const numeric = Number(value.replace(",", "."));
    if (!Number.isFinite(numeric) || numeric < 0) { Alert.alert("Límite no válido", "Escribe una cantidad igual o mayor a cero."); return; }
    onSave(numeric);
  };
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalBackdrop}><View style={[styles.modalSheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
    <View style={styles.modalHeader}><View><Text style={[styles.modalEyebrow, { color: colors.primary }]}>LÍMITE MENSUAL</Text><Text style={[styles.modalTitle, { color: colors.text }]}>{row?.category}</Text></View><Pressable onPress={onClose}><MaterialIcons name="close" size={23} color={colors.muted} /></Pressable></View>
    <Text style={[styles.modalDescription, { color: colors.muted }]}>Define cuánto quieres reservar para {row?.category?.toLowerCase()} en {monthLabel(month).toLowerCase()}.</Text>
    <TextInput autoFocus value={value} onChangeText={setValue} keyboardType="decimal-pad" placeholder="$ 0" placeholderTextColor={colors.muted} style={[styles.amountInput, { color: colors.text, borderColor: colors.border }]} />
    <Pressable onPress={save} style={[styles.saveButton, { backgroundColor: colors.primary }]}><Text style={[styles.saveButtonText, { color: colors.onPrimary }]}>Guardar límite</Text></Pressable>
  </View></View></Modal>;
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 28 },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", paddingHorizontal: 18, paddingTop: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 17 },
  kicker: { fontSize: 10, fontWeight: "900", letterSpacing: 1.5, marginBottom: 5 },
  title: { fontSize: 29, fontWeight: "900", letterSpacing: -1 },
  targetIcon: { width: 42, height: 42, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(184,245,0,0.10)" },
  monthLine: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  monthHint: { fontSize: 11, fontWeight: "700" },
  totalCard: { padding: 20 },
  totalTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  totalLabel: { fontSize: 10, fontWeight: "800", letterSpacing: 1.1, marginBottom: 6 },
  totalAmount: { fontSize: 34, fontWeight: "900", letterSpacing: -1.2 },
  statusBadge: { borderRadius: 999, paddingVertical: 7, paddingHorizontal: 9 },
  statusText: { fontSize: 9, fontWeight: "900", letterSpacing: 0.6 },
  totalMeta: { flexDirection: "row", justifyContent: "space-between", marginTop: 22, marginBottom: 7 },
  totalMetaText: { fontSize: 11, fontWeight: "700" },
  totalBar: { height: 8, borderRadius: 999, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.08)" },
  totalBarFill: { height: "100%", borderRadius: 999 },
  listCard: { paddingTop: 5, paddingBottom: 5 },
  budgetItem: { paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "rgba(255,255,255,0.06)" },
  rowTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  nameWrap: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  name: { fontSize: 14, fontWeight: "800" },
  amountWrap: { flexDirection: "row", alignItems: "baseline" },
  spent: { fontSize: 14, fontWeight: "900" },
  limit: { fontSize: 11, marginLeft: 4, fontWeight: "600" },
  track: { height: 7, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden", marginTop: 10 },
  fill: { height: "100%", borderRadius: 999 },
  rowBottom: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  status: { fontSize: 11, fontWeight: "700" },
  percent: { fontSize: 11, fontWeight: "800" },
  helper: { textAlign: "center", fontSize: 11, lineHeight: 17, marginTop: 3, paddingHorizontal: 20 },
  modalBackdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(4,6,15,0.72)" },
  modalSheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, padding: 20 },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  modalEyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.4, marginBottom: 5 },
  modalTitle: { fontSize: 24, fontWeight: "900" },
  modalDescription: { fontSize: 12, lineHeight: 18, marginBottom: 16 },
  amountInput: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 13, fontSize: 25, fontWeight: "900", marginBottom: 11 },
  saveButton: { borderRadius: 999, alignItems: "center", paddingVertical: 13 },
  saveButtonText: { color: "#080808", fontSize: 13, fontWeight: "900" },
});
