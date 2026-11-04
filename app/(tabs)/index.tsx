import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Card, BudgetBar, InsightCard, Metric, MonthSwitcher, MovementRow, SectionTitle, TrendChart } from "@/components/budget";
import { ThemePicker } from "@/components/theme-picker";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { BrandMark } from "@/components/brand-mark";
import { SavingsGoals } from "@/components/savings-goals";
import { formatCurrency, getCategoryRows, getInsight, getMonthMovements, getSummary, getTrend, monthKey, shiftMonth, useBudget } from "@/lib/budget-store";

export default function HomeScreen() {
  const colors = useColors();
  const { data, isHydrated } = useBudget();
  const [month, setMonth] = useState(monthKey());
  const pulse = useMemo(() => new Animated.Value(0), []);
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 1200, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 1200, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  const summary = useMemo(() => getSummary(data, month), [data, month]);
  const rows = useMemo(() => getCategoryRows(data, month), [data, month]);
  const trend = useMemo(() => getTrend(data, month), [data, month]);
  const insight = useMemo(() => getInsight(rows), [rows]);
  const recent = useMemo(() => getMonthMovements(data, month).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4), [data, month]);
  const balance = summary.income - summary.expense;
  const totalBudget = rows.reduce((total, row) => total + row.limit, 0);
  const totalRemaining = totalBudget - summary.expense;

  return (
    <ScreenContainer containerClassName="bg-background" safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.topLine}>
            <View style={styles.brandBlock}>
              <View style={[styles.brandBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}><BrandMark size={34} color={colors.primary} ink={colors.text} /></View>
              <View>
              <Text style={[styles.kicker, { color: colors.primary }]}>VAULT // ALCANCÍA MÓVIL</Text>
              <Text style={[styles.greeting, { color: colors.text }]}>Tu dinero es código.</Text>
              </View>
            </View>
            <View style={styles.actions}>
              <ThemePicker />
              <Pressable onPress={() => router.push("/movimientos")} style={[styles.iconButton, { borderColor: colors.border, backgroundColor: colors.surface }]}>
                <MaterialIcons name="add" size={22} color={colors.primary} />
              </Pressable>
            </View>
          </View>

          <View style={styles.monthRow}>
            <MonthSwitcher month={month} onChange={(direction) => setMonth(shiftMonth(month, direction === "prev" ? -1 : 1))} />
            <Text style={[styles.savedLabel, { color: colors.muted }]}>{isHydrated ? "Guardado en este navegador" : "Cargando tus datos…"}</Text>
          </View>

          <Card accent style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <View>
                <Text style={[styles.heroLabel, { color: colors.muted }]}>LEDGER // SALDO DISPONIBLE</Text>
                <Text style={[styles.heroAmount, { color: colors.text }]}>{formatCurrency(balance)}</Text>
              </View>
              <View style={[styles.pulse, { backgroundColor: `${colors.primary}18` }]}><Animated.View style={[styles.pulseDot, { backgroundColor: colors.primary, transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] }) }], opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 0.45] }) }]} /><Text style={[styles.pulseText, { color: colors.primary }]}>EN CONTROL</Text></View>
            </View>
            <View style={[styles.metricsRow, { borderTopColor: colors.border }]}>
              <Metric label="Ingresos" value={formatCurrency(summary.income)} tone="income" />
              <Metric label="Gastos" value={formatCurrency(summary.expense)} tone="expense" />
              <Metric label="Queda" value={totalBudget ? formatCurrency(totalRemaining) : "—"} tone="neutral" />
            </View>
          </Card>

          <InsightCard title={insight.title} body={insight.body} tone={insight.tone} />

          <SavingsGoals />

          <SectionTitle eyebrow="Ritmo mensual" title="Gasto por categoría" action="Editar límites" onAction={() => router.push("/presupuestos")} />
          <Card>
            {rows.filter((row) => row.spent > 0 || row.limit > 0).map((row) => <BudgetBar key={row.category} row={row} maxSpent={summary.expense} />)}
            {!rows.some((row) => row.spent > 0 || row.limit > 0) ? <Text style={[styles.emptyText, { color: colors.muted }]}>Añade tu primer movimiento para ver el ritmo de gasto.</Text> : null}
            <Pressable onPress={() => router.push("/presupuestos")} style={[styles.cardAction, { borderTopColor: colors.border }]}>
              <Text style={[styles.cardActionText, { color: colors.income }]}>Ver todos los límites</Text><MaterialIcons name="arrow-forward" size={16} color={colors.income} />
            </Pressable>
          </Card>

          <SectionTitle eyebrow="Seis meses" title="La película completa" />
          <Card>
            <TrendChart points={trend} />
          </Card>

          <SectionTitle eyebrow="Actividad reciente" title="Últimos movimientos" action="Ver todos" onAction={() => router.push("/movimientos")} />
          <Card style={styles.lastCard}>
            {recent.map((movement) => <MovementRow key={movement.id} movement={movement} onPress={() => router.push("/movimientos")} />)}
            {!recent.length ? <Text style={[styles.emptyText, { color: colors.muted }]}>Todavía no hay movimientos en este mes.</Text> : null}
          </Card>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  brandBlock: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandBadge: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  scrollContent: { paddingBottom: 26 },
  content: { width: "100%", maxWidth: 620, alignSelf: "center", paddingHorizontal: 18, paddingTop: 12 },
  topLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  kicker: { fontSize: 10, fontWeight: "900", letterSpacing: 1.5, marginBottom: 5 },
  greeting: { fontSize: 28, fontWeight: "900", letterSpacing: -1.1 },
  iconButton: { width: 42, height: 42, borderRadius: 15, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  actions: { flexDirection: "row", gap: 8 },
  monthRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  savedLabel: { fontSize: 10, fontWeight: "600" },
  heroCard: { padding: 20 },
  heroHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 },
  heroLabel: { fontSize: 11, fontWeight: "800", letterSpacing: 1.1, marginBottom: 7 },
  heroAmount: { fontSize: 39, fontWeight: "900", letterSpacing: -1.5 },
  pulse: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 7, paddingHorizontal: 9, borderRadius: 999 },
  pulseDot: { width: 6, height: 6, borderRadius: 4 },
  pulseText: { fontSize: 9, fontWeight: "900", letterSpacing: 0.6 },
  metricsRow: { flexDirection: "row", gap: 12, paddingTop: 16, borderTopWidth: 1 },
  cardAction: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, borderTopWidth: 1, marginTop: 2, paddingTop: 14 },
  cardActionText: { fontSize: 13, fontWeight: "800" },
  emptyText: { fontSize: 13, lineHeight: 19, paddingVertical: 10 },
  lastCard: { paddingTop: 5, paddingBottom: 6 },
});
