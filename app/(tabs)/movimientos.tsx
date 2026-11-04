import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Alert, Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";

import { Card, MonthSwitcher, MovementRow, SectionTitle } from "@/components/budget";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { EXPENSE_CATEGORIES, exportBudgetsCsv, exportMovementsCsv, formatCurrency, getMonthMovements, INCOME_CATEGORIES, isValidIsoDate, monthKey, monthLabel, shiftMonth, type BudgetMovement, type MovementType, useBudget, validateMovementCsv, type CsvImportResult, type RecurringExpense } from "@/lib/budget-store";
import { notifyIfOverBudget } from "@/lib/local-alerts";

function downloadCsv(filename: string, text: string) {
  if (Platform.OS === "web") {
    const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  } else {
    Share.share({ message: text, title: filename }).catch(() => undefined);
  }
}

export default function MovementsScreen() {
  const colors = useColors();
  const params = useLocalSearchParams<{ new?: string }>();
  const { data, addMovement, updateMovement, deleteMovement, importMovements, duplicateMovement, addRecurring, deleteRecurring } = useBudget();
  const recurring = data.recurring;
  const [month, setMonth] = useState(monthKey());
  const [filter, setFilter] = useState<"all" | MovementType>("all");
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(params.new === "1");
  const [editing, setEditing] = useState<BudgetMovement | null>(null);
  const [formVersion, setFormVersion] = useState(0);
  const [importOpen, setImportOpen] = useState(false);
  const [csvText, setCsvText] = useState("");
  const [preview, setPreview] = useState<CsvImportResult | null>(null);
  const [recurringOpen, setRecurringOpen] = useState(false);

  const movements = useMemo(() => getMonthMovements(data, month)
    .filter((movement) => filter === "all" || movement.type === filter)
    .filter((movement) => !search.trim() || `${movement.description} ${movement.category}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date)), [data, month, filter, search]);
  const totals = useMemo(() => movements.reduce((result, movement) => {
    if (movement.type === "income") result.income += movement.amount;
    else result.expense += movement.amount;
    return result;
  }, { income: 0, expense: 0 }), [movements]);

  const openNew = () => { setEditing(null); setFormVersion((version) => version + 1); setFormOpen(true); };
  const openEdit = (movement: BudgetMovement) => { setEditing(movement); setFormVersion((version) => version + 1); setFormOpen(true); };
  const remove = (movement: BudgetMovement) => {
    const confirmed = Platform.OS === "web" ? window.confirm(`¿Eliminar “${movement.description}”?`) : undefined;
    if (confirmed === true) deleteMovement(movement.id);
    if (Platform.OS !== "web") Alert.alert("Eliminar movimiento", `¿Quieres eliminar “${movement.description}”?`, [{ text: "Cancelar", style: "cancel" }, { text: "Eliminar", style: "destructive", onPress: () => deleteMovement(movement.id) }]);
  };
  const exportAll = () => {
    downloadCsv(`alcancia-movil-movimientos-${month}.csv`, exportMovementsCsv(data));
    setTimeout(() => downloadCsv(`alcancia-movil-presupuestos-${month}.csv`, exportBudgetsCsv(data)), 180);
  };
  const previewImport = () => setPreview(validateMovementCsv(csvText));
  const confirmImport = () => {
    if (!preview?.rows.length) return;
    importMovements(preview.rows);
    setCsvText("");
    setPreview(null);
    setImportOpen(false);
  };
  const chooseFile = () => {
    if (Platform.OS !== "web") return;
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,text/csv";
    input.onchange = async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) setCsvText(await file.text());
    };
    input.click();
  };
  const saveMovement = (movement: Omit<BudgetMovement, "id">) => {
    if (editing) updateMovement({ ...movement, id: editing.id }); else addMovement(movement);
    if (movement.type === "expense") {
      const existing = getMonthMovements(data, monthKey(movement.date)).filter((item) => item.type === "expense" && item.category === movement.category && item.id !== editing?.id).reduce((total, item) => total + item.amount, 0);
      const limit = data.budgets.find((item) => item.month === monthKey(movement.date) && item.category === movement.category)?.limit ?? 0;
      notifyIfOverBudget(movement.category, existing + movement.amount, limit);
    }
    setFormOpen(false);
  };

  return (
    <ScreenContainer containerClassName="bg-background" safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
            <View style={styles.headerRow}>
            <View><Text style={[styles.kicker, { color: colors.primary }]}>LEDGER // AUDITORÍA</Text><Text style={[styles.title, { color: colors.text }]}>Movimientos</Text></View>
            <Pressable onPress={openNew} style={[styles.addButton, { backgroundColor: colors.primary }]}><MaterialIcons name="add" size={22} color={colors.onPrimary} /><Text style={[styles.addButtonText, { color: colors.onPrimary }]}>Añadir</Text></Pressable>
          </View>
          <View style={styles.monthLine}><MonthSwitcher month={month} onChange={(direction) => setMonth(shiftMonth(month, direction === "prev" ? -1 : 1))} /><Text style={[styles.monthHint, { color: colors.muted }]}>{monthLabel(month)}</Text></View>

          <View style={styles.toolbar}>
            <View style={[styles.filters, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {(["all", "expense", "income"] as const).map((item) => {
                const active = filter === item;
                return <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterChip, active && { backgroundColor: colors.primary }]}><Text style={[styles.filterText, { color: active ? colors.onPrimary : colors.muted }]}>{item === "all" ? "Todos" : item === "expense" ? "Gastos" : "Ingresos"}</Text></Pressable>;
              })}
            </View>
            <Pressable onPress={() => setImportOpen(true)} hitSlop={8}><MaterialIcons name="upload-file" size={21} color={colors.income} /></Pressable>
            <Pressable onPress={exportAll} hitSlop={8}><MaterialIcons name="download" size={21} color={colors.income} /></Pressable>
          </View>
          <View style={[styles.searchBox, { backgroundColor: colors.surface, borderColor: colors.border }]}><MaterialIcons name="search" size={19} color={colors.muted} /><TextInput value={search} onChangeText={setSearch} placeholder="Buscar por descripción o categoría" placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.text }]} /></View>

          <Card style={styles.summaryCard}>
            <View><Text style={[styles.summaryLabel, { color: colors.muted }]}>TOTAL DEL FILTRO</Text><Text style={[styles.summaryAmount, { color: colors.text }]}>{formatCurrency(totals.income - totals.expense)}</Text></View>
            <View style={styles.summaryRight}><Text style={[styles.summarySmall, { color: colors.income }]}>+{formatCurrency(totals.income)}</Text><Text style={[styles.summarySmall, { color: colors.expense }]}>−{formatCurrency(totals.expense)}</Text></View>
          </Card>

          <SectionTitle eyebrow={`${movements.length} registros`} title="Actividad" />
          <Card style={styles.listCard}>
            {movements.map((movement) => <View key={movement.id} style={styles.movementItem}><MovementRow movement={movement} onPress={() => openEdit(movement)} /><Pressable onPress={() => duplicateMovement(movement)} style={styles.duplicateButton}><MaterialIcons name="content-copy" size={14} color={colors.income} /><Text style={[styles.duplicateText, { color: colors.income }]}>Duplicar</Text></Pressable></View>)}
            {!movements.length ? <View style={styles.empty}><MaterialIcons name="inbox" size={30} color={colors.muted} /><Text style={[styles.emptyTitle, { color: colors.text }]}>Nada por aquí todavía</Text><Text style={[styles.emptyText, { color: colors.muted }]}>Añade un ingreso o gasto para empezar a ver tu ritmo.</Text></View> : null}
          </Card>
          <Text style={[styles.tapHint, { color: colors.muted }]}>Toca un registro para editarlo o eliminarlo.</Text>
          <View style={styles.recurringHeader}><SectionTitle eyebrow={`${recurring.length} plantillas`} title="Gastos recurrentes" /><Pressable onPress={() => setRecurringOpen(true)} style={[styles.recurringAdd, { backgroundColor: colors.secondary }]}><MaterialIcons name="add" size={16} color={colors.onPrimary} /><Text style={[styles.recurringAddText, { color: colors.onPrimary }]}>Añadir</Text></Pressable></View>
          <Card style={styles.listCard}>{recurring.length ? recurring.map((expense) => <View key={expense.id} style={styles.recurringRow}><View style={[styles.recurringIcon, { backgroundColor: `${colors.secondary}22` }]}><MaterialIcons name="autorenew" size={18} color={colors.secondary} /></View><View style={styles.recurringCopy}><Text style={[styles.recurringTitle, { color: colors.text }]}>{expense.description}</Text><Text style={[styles.recurringMeta, { color: colors.muted }]}>{formatCurrency(expense.amount)} · día {expense.dayOfMonth} · {expense.category}</Text></View><Pressable onPress={() => addMovement({ type: "expense", amount: expense.amount, category: expense.category, description: expense.description, date: new Date().toISOString().slice(0, 10) })} style={styles.registerButton}><MaterialIcons name="add" size={14} color={colors.primary} /><Text style={[styles.registerText, { color: colors.primary }]}>Registrar</Text></Pressable><Pressable onPress={() => deleteRecurring(expense.id)} hitSlop={10}><MaterialIcons name="delete-outline" size={19} color={colors.expense} /></Pressable></View>) : <Text style={[styles.emptyText, { color: colors.muted }]}>Guarda renta, suscripciones o servicios para registrarlos más rápido cada mes.</Text>}</Card>
        </View>
      </ScrollView>

      <MovementModal key={`${editing?.id ?? "new"}-${formVersion}`} visible={formOpen} movement={editing} onClose={() => setFormOpen(false)} onSave={saveMovement} onDelete={editing ? () => { remove(editing); setFormOpen(false); } : undefined} />
      <RecurringModal visible={recurringOpen} onClose={() => setRecurringOpen(false)} onSave={(expense) => { addRecurring(expense); setRecurringOpen(false); }} />

      <Modal visible={importOpen} transparent animationType="slide" onRequestClose={() => setImportOpen(false)}>
        <View style={styles.modalBackdrop}><View style={[styles.modalSheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.modalHeader}><View><Text style={[styles.modalEyebrow, { color: colors.primary }]}>IMPORTAR</Text><Text style={[styles.modalTitle, { color: colors.text }]}>Trae tus movimientos</Text></View><Pressable onPress={() => setImportOpen(false)}><MaterialIcons name="close" size={23} color={colors.muted} /></Pressable></View>
          <Text style={[styles.modalDescription, { color: colors.muted }]}>Usa columnas type, amount, category, description y date. La fecha debe tener formato YYYY-MM-DD.</Text>
          {Platform.OS === "web" ? <Pressable onPress={chooseFile} style={[styles.fileButton, { borderColor: colors.income }]}><MaterialIcons name="attach-file" size={18} color={colors.income} /><Text style={[styles.fileButtonText, { color: colors.income }]}>Elegir archivo CSV</Text></Pressable> : null}
          <TextInput value={csvText} onChangeText={(value) => { setCsvText(value); setPreview(null); }} multiline numberOfLines={6} placeholder="Pega aquí el contenido CSV…" placeholderTextColor={colors.muted} style={[styles.csvInput, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]} />
          <Pressable onPress={previewImport} style={[styles.primaryButton, { backgroundColor: colors.income }]}><Text style={[styles.primaryButtonText, { color: colors.onPrimary }]}>Validar y previsualizar</Text></Pressable>
          {preview ? <View style={[styles.previewBox, { borderColor: preview.errors.length ? colors.expense : colors.primary }]}><Text style={[styles.previewTitle, { color: colors.text }]}>{preview.rows.length} de {preview.totalRows} filas listas</Text>{preview.errors.slice(0, 3).map((error) => <Text key={error} style={[styles.previewError, { color: colors.expense }]}>{error}</Text>)}{preview.rows.length ? <Pressable onPress={confirmImport} style={[styles.primaryButton, { backgroundColor: colors.primary, marginTop: 10 }]}><Text style={styles.primaryButtonText}>Incorporar filas válidas</Text></Pressable> : null}</View> : null}
        </View></View>
      </Modal>
    </ScreenContainer>
  );
}

function MovementModal({ visible, movement, onClose, onSave, onDelete }: { visible: boolean; movement: BudgetMovement | null; onClose: () => void; onSave: (movement: Omit<BudgetMovement, "id">) => void; onDelete?: () => void }) {
  const colors = useColors();
  const [type, setType] = useState<MovementType>(movement?.type ?? "expense");
  const [amount, setAmount] = useState(movement ? String(movement.amount) : "");
  const [category, setCategory] = useState(movement?.category ?? EXPENSE_CATEGORIES[0]);
  const [description, setDescription] = useState(movement?.description ?? "");
  const [date, setDate] = useState(movement?.date ?? new Date().toISOString().slice(0, 10));
  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const save = () => {
    const numericAmount = Number(amount.replace(",", "."));
    if (!Number.isFinite(numericAmount) || numericAmount <= 0 || !description.trim() || !isValidIsoDate(date)) {
      Alert.alert("Falta un dato", "Añade un importe, una descripción y una fecha válida.");
      return;
    }
    onSave({ type, amount: numericAmount, category, description: description.trim(), date });
  };
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalBackdrop}><View style={[styles.modalSheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
    <View style={styles.modalHeader}><View><Text style={[styles.modalEyebrow, { color: colors.primary }]}>{movement ? "EDITAR" : "NUEVO REGISTRO"}</Text><Text style={[styles.modalTitle, { color: colors.text }]}>{type === "expense" ? "¿En qué se fue?" : "¿Qué entró?"}</Text></View><Pressable onPress={onClose}><MaterialIcons name="close" size={23} color={colors.muted} /></Pressable></View>
    <View style={[styles.typeSwitch, { backgroundColor: `${colors.muted}12` }]}><Pressable onPress={() => { setType("expense"); setCategory(EXPENSE_CATEGORIES[0]); }} style={[styles.typeOption, type === "expense" && { backgroundColor: `${colors.expense}22` }]}><Text style={[styles.typeText, { color: type === "expense" ? colors.expense : colors.muted }]}>Gasto</Text></Pressable><Pressable onPress={() => { setType("income"); setCategory(INCOME_CATEGORIES[0]); }} style={[styles.typeOption, type === "income" && { backgroundColor: `${colors.income}22` }]}><Text style={[styles.typeText, { color: type === "income" ? colors.income : colors.muted }]}>Ingreso</Text></Pressable></View>
    <Text style={[styles.inputLabel, { color: colors.muted }]}>IMPORTE</Text><TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="$ 0" placeholderTextColor={colors.muted} style={[styles.amountInput, { color: colors.text, borderColor: colors.border }]} />
    <Text style={[styles.inputLabel, { color: colors.muted }]}>CATEGORÍA</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>{categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.categoryChip, { borderColor: colors.border }, category === item && { backgroundColor: colors.primary, borderColor: colors.primary }]}><Text style={[styles.categoryChipText, { color: category === item ? colors.onPrimary : colors.muted }]}>{item}</Text></Pressable>)}</ScrollView>
    <Text style={[styles.inputLabel, { color: colors.muted }]}>DESCRIPCIÓN</Text><TextInput value={description} onChangeText={setDescription} placeholder="Ej. Cena del viernes" placeholderTextColor={colors.muted} style={[styles.textInput, { color: colors.text, borderColor: colors.border }]} />
    <Text style={[styles.inputLabel, { color: colors.muted }]}>FECHA</Text><TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" placeholderTextColor={colors.muted} style={[styles.textInput, { color: colors.text, borderColor: colors.border }]} />
    <Pressable onPress={save} style={[styles.primaryButton, { backgroundColor: colors.primary }]}><Text style={[styles.primaryButtonText, { color: colors.onPrimary }]}>{movement ? "Guardar cambios" : "Guardar movimiento"}</Text></Pressable>
    {onDelete ? <Pressable onPress={onDelete} style={styles.deleteButton}><MaterialIcons name="delete-outline" size={17} color={colors.expense} /><Text style={styles.deleteText}>Eliminar movimiento</Text></Pressable> : null}
  </View></View></Modal>;
}

function RecurringModal({ visible, onClose, onSave }: { visible: boolean; onClose: () => void; onSave: (expense: Omit<RecurringExpense, "id">) => void }) {
  const colors = useColors();
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [dayOfMonth, setDayOfMonth] = useState("1");
  const save = () => { const numericAmount = Number(amount.replace(",", ".")); const day = Number(dayOfMonth); if (!description.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0 || !Number.isInteger(day) || day < 1 || day > 28) { Alert.alert("Revisa los datos", "Usa un importe, descripción y día del 1 al 28."); return; } onSave({ amount: numericAmount, description: description.trim(), category, dayOfMonth: day, active: true }); setAmount(""); setDescription(""); setDayOfMonth("1"); };
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}><View style={styles.modalBackdrop}><View style={[styles.modalSheet, { backgroundColor: colors.surface, borderColor: colors.border }]}><View style={styles.modalHeader}><View><Text style={[styles.modalEyebrow, { color: colors.secondary }]}>PLANTILLA MENSUAL</Text><Text style={[styles.modalTitle, { color: colors.text }]}>Un gasto que se repite</Text></View><Pressable onPress={onClose}><MaterialIcons name="close" size={23} color={colors.muted} /></Pressable></View><TextInput value={description} onChangeText={setDescription} placeholder="Ej. Netflix, renta o internet" placeholderTextColor={colors.muted} style={[styles.textInput, { color: colors.text, borderColor: colors.border }]} /><TextInput value={amount} onChangeText={setAmount} keyboardType="decimal-pad" placeholder="Importe mensual · $0" placeholderTextColor={colors.muted} style={[styles.textInput, { color: colors.text, borderColor: colors.border }]} /><View style={styles.recurringInputs}><TextInput value={dayOfMonth} onChangeText={setDayOfMonth} keyboardType="number-pad" placeholder="Día" placeholderTextColor={colors.muted} style={[styles.dayInput, { color: colors.text, borderColor: colors.border }]} /><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>{EXPENSE_CATEGORIES.slice(0, 5).map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.categoryChip, { borderColor: colors.border }, category === item && { backgroundColor: colors.secondary, borderColor: colors.secondary }]}><Text style={[styles.categoryChipText, { color: category === item ? colors.onPrimary : colors.muted }]}>{item}</Text></Pressable>)}</ScrollView></View><Pressable onPress={save} style={[styles.primaryButton, { backgroundColor: colors.secondary }]}><Text style={styles.primaryButtonText}>Guardar recurrente</Text></Pressable></View></View></Modal>;
}

const styles = StyleSheet.create({
  scrollContent: { paddingBottom: 28 },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", paddingHorizontal: 18, paddingTop: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 17 },
  kicker: { fontSize: 10, fontWeight: "900", letterSpacing: 1.5, marginBottom: 5 },
  title: { fontSize: 29, fontWeight: "900", letterSpacing: -1 },
  addButton: { flexDirection: "row", alignItems: "center", gap: 5, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 10 },
  addButtonText: { color: "#080808", fontSize: 13, fontWeight: "900" },
  monthLine: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  monthHint: { fontSize: 11, fontWeight: "700" },
  toolbar: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14 },
  filters: { flex: 1, flexDirection: "row", borderWidth: 1, borderRadius: 13, padding: 3 },
  filterChip: { flex: 1, alignItems: "center", borderRadius: 10, paddingVertical: 8 },
  filterText: { fontSize: 11, fontWeight: "800" },
  summaryCard: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 15 },
  summaryLabel: { fontSize: 10, fontWeight: "800", letterSpacing: 1, marginBottom: 4 },
  summaryAmount: { fontSize: 25, fontWeight: "900" },
  summaryRight: { alignItems: "flex-end", gap: 5 },
  summarySmall: { fontSize: 12, fontWeight: "800" },
  listCard: { paddingTop: 5, paddingBottom: 6 },
  movementItem: { borderBottomWidth: 0, paddingBottom: 3 },
  duplicateButton: { alignSelf: "flex-end", flexDirection: "row", alignItems: "center", gap: 4, paddingVertical: 4, paddingHorizontal: 5 },
  duplicateText: { fontSize: 10, fontWeight: "800" },
  recurringHeader: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 22 },
  recurringAdd: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12, marginBottom: 10 },
  recurringAddText: { fontSize: 11, fontWeight: "900" },
  recurringRow: { minHeight: 62, flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 5 },
  recurringIcon: { width: 36, height: 36, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  recurringCopy: { flex: 1 },
  recurringTitle: { fontSize: 13, fontWeight: "800" },
  recurringMeta: { fontSize: 10, marginTop: 3 },
  registerButton: { flexDirection: "row", alignItems: "center", gap: 2, paddingVertical: 5, paddingHorizontal: 4 },
  registerText: { fontSize: 10, fontWeight: "900" },
  recurringInputs: { flexDirection: "row", alignItems: "center", gap: 8 },
  dayInput: { width: 58, height: 45, borderWidth: 1, borderRadius: 13, paddingHorizontal: 12, fontSize: 14, textAlign: "center" },
  empty: { alignItems: "center", paddingVertical: 30, paddingHorizontal: 20 },
  emptyTitle: { fontSize: 15, fontWeight: "800", marginTop: 9 },
  emptyText: { textAlign: "center", fontSize: 12, lineHeight: 18, marginTop: 5 },
  tapHint: { textAlign: "center", fontSize: 11, marginTop: 2 },
  searchBox: { flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1, borderRadius: 13, paddingHorizontal: 11, marginBottom: 14 },
  searchInput: { flex: 1, minHeight: 40, fontSize: 12 },
  modalBackdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(4,6,15,0.72)" },
  modalSheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, padding: 20, maxHeight: "92%" },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 17 },
  modalEyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.4, marginBottom: 5 },
  modalTitle: { fontSize: 24, fontWeight: "900", letterSpacing: -0.7 },
  modalDescription: { fontSize: 12, lineHeight: 18, marginBottom: 13 },
  typeSwitch: { flexDirection: "row", borderRadius: 13, backgroundColor: "rgba(255,255,255,0.05)", padding: 3, marginBottom: 16 },
  typeOption: { flex: 1, alignItems: "center", borderRadius: 10, paddingVertical: 9 },
  typeText: { fontSize: 13, fontWeight: "900" },
  inputLabel: { fontSize: 10, fontWeight: "900", letterSpacing: 1, marginBottom: 7, marginTop: 5 },
  amountInput: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 24, fontWeight: "900", marginBottom: 9 },
  textInput: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 11, fontSize: 14, marginBottom: 9 },
  categoryScroll: { gap: 8, paddingBottom: 7 },
  categoryChip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  categoryChipText: { fontSize: 11, fontWeight: "800" },
  primaryButton: { alignItems: "center", justifyContent: "center", borderRadius: 999, paddingVertical: 13, marginTop: 7 },
  primaryButtonText: { color: "#080808", fontSize: 13, fontWeight: "900" },
  deleteButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 14 },
  deleteText: { color: "#C84E73", fontSize: 12, fontWeight: "800" },
  fileButton: { borderWidth: 1, borderRadius: 999, borderStyle: "dashed", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 7, paddingVertical: 11, marginBottom: 10 },
  fileButtonText: { fontSize: 13, fontWeight: "800" },
  csvInput: { minHeight: 122, textAlignVertical: "top", borderWidth: 1, borderRadius: 13, padding: 12, fontSize: 12, marginBottom: 8 },
  previewBox: { borderWidth: 1, borderRadius: 13, padding: 12, marginTop: 12 },
  previewTitle: { fontSize: 13, fontWeight: "800" },
  previewError: { fontSize: 11, marginTop: 5, lineHeight: 15 },
});
