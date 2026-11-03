import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, Text, View, type StyleProp, type ViewStyle } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";

import { useColors } from "@/hooks/use-colors";
import { formatCurrency, monthLabel, shortDate, type BudgetMovement, type CategoryRow, type TrendPoint } from "@/lib/budget-store";
import { GlassSurface } from "@/components/glass";

export function Card({ children, style, accent }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; accent?: boolean }) {
  const colors = useColors();
  return (
    <GlassSurface intensity={accent ? "strong" : "regular"} style={[styles.card, { borderColor: accent ? colors.primary : colors.border }, style]}>
      {children}
    </GlassSurface>
  );
}

export function SectionTitle({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  const colors = useColors();
  return (
    <View style={styles.sectionHeader}>
      <View style={{ flex: 1 }}>
        <View style={[styles.sectionMarker, { backgroundColor: colors.primary }]} />
        {eyebrow ? <Text style={[styles.eyebrow, { color: colors.primary }]}>{eyebrow.toUpperCase()}</Text> : null}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      </View>
      {action && onAction ? <Pressable onPress={onAction} style={styles.linkButton}><Text style={[styles.linkText, { color: colors.income }]}>{action}</Text></Pressable> : null}
    </View>
  );
}

export function MonthSwitcher({ month, onChange }: { month: string; onChange: (month: string) => void }) {
  const colors = useColors();
  return (
    <View style={[styles.monthSwitcher, { borderColor: colors.border, backgroundColor: colors.surface }]}> 
      <Pressable onPress={() => onChange("prev")} hitSlop={10} style={styles.monthArrow}><MaterialIcons name="chevron-left" size={20} color={colors.muted} /></Pressable>
      <Text style={[styles.monthText, { color: colors.text }]}>{monthLabel(month)}</Text>
      <Pressable onPress={() => onChange("next")} hitSlop={10} style={styles.monthArrow}><MaterialIcons name="chevron-right" size={20} color={colors.muted} /></Pressable>
    </View>
  );
}

export function Metric({ label, value, tone }: { label: string; value: string; tone: "income" | "expense" | "neutral" }) {
  const colors = useColors();
  const toneColor = tone === "income" ? colors.income : tone === "expense" ? colors.expense : colors.primary;
  return (
    <View style={styles.metric}>
      <Text style={[styles.metricLabel, { color: colors.muted }]}>{label}</Text>
      <Text style={[styles.metricValue, { color: toneColor }]}>{value}</Text>
    </View>
  );
}

export function BudgetBar({ row, maxSpent }: { row: CategoryRow; maxSpent: number }) {
  const colors = useColors();
  const fillWidth = row.limit > 0 ? Math.min(row.spent / row.limit, 1) : row.spent > 0 ? 1 : 0;
  const fillColor = row.limit > 0 && row.spent > row.limit ? colors.expense : colors.primary;
  return (
    <View style={styles.budgetRow}>
      <View style={styles.budgetRowTop}>
        <View style={styles.categoryNameWrap}>
          <View style={[styles.categoryDot, { backgroundColor: fillColor }]} />
          <Text style={[styles.categoryName, { color: colors.text }]}>{row.category}</Text>
        </View>
        <Text style={[styles.categoryAmount, { color: colors.text }]}>{formatCurrency(row.spent)}</Text>
      </View>
      <View style={[styles.barTrack, { backgroundColor: `${colors.muted}20` }]}>
        <View style={[styles.barFill, { width: `${Math.max(fillWidth * 100, row.spent > 0 ? 3 : 0)}%`, backgroundColor: fillColor }]} />
      </View>
      <View style={styles.budgetRowBottom}>
        <Text style={[styles.budgetMeta, { color: colors.muted }]}>{row.limit > 0 ? `${row.percentage}% de ${formatCurrency(row.limit)}` : "Sin límite definido"}</Text>
        {row.limit > 0 ? <Text style={[styles.budgetMeta, { color: row.remaining < 0 ? colors.expense : colors.muted }]}>{row.remaining < 0 ? `${formatCurrency(Math.abs(row.remaining))} arriba` : `${formatCurrency(row.remaining)} queda`}</Text> : null}
      </View>
    </View>
  );
}

export function TrendChart({ points }: { points: TrendPoint[] }) {
  const colors = useColors();
  const width = 330;
  const height = 170;
  const chartLeft = 18;
  const chartRight = width - 14;
  const chartTop = 14;
  const chartBottom = 132;
  const maxValue = Math.max(...points.flatMap((point) => [point.income, point.expense]), 1);
  const x = (index: number) => chartLeft + (index * (chartRight - chartLeft)) / Math.max(points.length - 1, 1);
  const y = (value: number) => chartBottom - (value / maxValue) * (chartBottom - chartTop);
  const incomePoints = points.map((point, index) => `${x(index)},${y(point.income)}`).join(" ");
  const expensePoints = points.map((point, index) => `${x(index)},${y(point.expense)}`).join(" ");
  return (
    <View>
      <View style={styles.chartLegend}>
        <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.income }]} /><Text style={[styles.legendText, { color: colors.muted }]}>Ingresos</Text></View>
        <View style={styles.legendItem}><View style={[styles.legendDot, { backgroundColor: colors.expense }]} /><Text style={[styles.legendText, { color: colors.muted }]}>Gastos</Text></View>
      </View>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        {[0, 1, 2].map((step) => {
          const gridY = chartTop + step * ((chartBottom - chartTop) / 2);
          return <Line key={step} x1={chartLeft} x2={chartRight} y1={gridY} y2={gridY} stroke={colors.border} strokeWidth="1" strokeDasharray="4 5" />;
        })}
        <Polyline points={incomePoints} fill="none" stroke={colors.income} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <Polyline points={expensePoints} fill="none" stroke={colors.expense} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((point, index) => (
          <Circle key={`income-${point.month}`} cx={x(index)} cy={y(point.income)} r="4" fill={colors.surface} stroke={colors.income} strokeWidth="2" />
        ))}
        {points.map((point, index) => (
          <Circle key={`expense-${point.month}`} cx={x(index)} cy={y(point.expense)} r="4" fill={colors.surface} stroke={colors.expense} strokeWidth="2" />
        ))}
        {points.map((point, index) => (
          <SvgText key={`label-${point.month}`} x={x(index)} y={height - 10} fill={colors.muted} fontSize="11" textAnchor="middle">{point.label}</SvgText>
        ))}
      </Svg>
    </View>
  );
}

export function MovementRow({ movement, onPress }: { movement: BudgetMovement; onPress?: () => void }) {
  const colors = useColors();
  const isIncome = movement.type === "income";
  return (
    <Pressable onPress={onPress} style={styles.movementRow}>
      <View style={[styles.movementIcon, { backgroundColor: isIncome ? `${colors.income}18` : `${colors.expense}18` }]}> 
        <MaterialIcons name={isIncome ? "north-east" : "south-east"} size={18} color={isIncome ? colors.income : colors.expense} />
      </View>
      <View style={styles.movementDetails}>
        <Text style={[styles.movementTitle, { color: colors.text }]} numberOfLines={1}>{movement.description || movement.category}</Text>
        <Text style={[styles.movementSub, { color: colors.muted }]}>{movement.category} · {shortDate(movement.date)}</Text>
      </View>
      <Text style={[styles.movementAmount, { color: isIncome ? colors.income : colors.text }]}>{isIncome ? "+" : "−"}{formatCurrency(movement.amount)}</Text>
    </Pressable>
  );
}

export function InsightCard({ title, body, tone }: { title: string; body: string; tone: "warning" | "positive" | "neutral" }) {
  const colors = useColors();
  const color = tone === "warning" ? colors.expense : tone === "positive" ? colors.primary : colors.income;
  const icon = tone === "warning" ? "trending-up" : tone === "positive" ? "check-circle" : "lightbulb";
  return (
    <GlassSurface intensity="soft" style={[styles.insight, { borderColor: `${color}55` }]}>
      <View style={[styles.insightIcon, { backgroundColor: `${color}22` }]}><MaterialIcons name={icon} size={18} color={color} /></View>
      <View style={{ flex: 1 }}><Text style={[styles.insightTitle, { color: colors.text }]}>{title}</Text><Text style={[styles.insightBody, { color: colors.muted }]}>{body}</Text></View>
    </GlassSurface>
  );
}

const styles = {
  card: { borderRadius: 30, borderWidth: 1.5, padding: 18, marginBottom: 14 },
  sectionHeader: { flexDirection: "row", alignItems: "flex-end", marginBottom: 12 },
  sectionMarker: { position: "absolute" as const, left: -10, top: 3, width: 5, height: 30, borderRadius: 6, transform: [{ rotate: "7deg" }] },
  eyebrow: { fontSize: 11, letterSpacing: 1.4, fontWeight: "800", marginBottom: 4 },
  sectionTitle: { fontSize: 21, fontWeight: "900", letterSpacing: -0.8 },
  linkButton: { paddingVertical: 4, paddingHorizontal: 2 },
  linkText: { fontSize: 13, fontWeight: "700" },
  monthSwitcher: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", borderRadius: 999, borderWidth: 1, paddingVertical: 6, paddingHorizontal: 8 },
  monthArrow: { padding: 2 },
  monthText: { fontSize: 13, fontWeight: "700", marginHorizontal: 8 },
  metric: { flex: 1 },
  metricLabel: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 5 },
  metricValue: { fontSize: 18, fontWeight: "900" },
  budgetRow: { marginBottom: 17 },
  budgetRowTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  categoryNameWrap: { flexDirection: "row", alignItems: "center", flex: 1 },
  categoryDot: { width: 8, height: 8, borderRadius: 4, marginRight: 9 },
  categoryName: { fontSize: 14, fontWeight: "700" },
  categoryAmount: { fontSize: 14, fontWeight: "800" },
  barTrack: { height: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 999 },
  budgetRowBottom: { flexDirection: "row", justifyContent: "space-between", marginTop: 7 },
  budgetMeta: { fontSize: 11, fontWeight: "600" },
  chartLegend: { flexDirection: "row", gap: 16, marginBottom: 2 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendDot: { width: 7, height: 7, borderRadius: 4 },
  legendText: { fontSize: 11, fontWeight: "700" },
  movementRow: { flexDirection: "row", alignItems: "center", paddingVertical: 11, gap: 11 },
  movementIcon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  movementDetails: { flex: 1 },
  movementTitle: { fontSize: 14, fontWeight: "900" },
  movementSub: { fontSize: 11, marginTop: 3 },
  movementAmount: { fontSize: 14, fontWeight: "800" },
  insight: { flexDirection: "row", gap: 11, padding: 13, borderWidth: 1, borderRadius: 23, marginBottom: 16, alignItems: "flex-start" },
  insightIcon: { width: 34, height: 34, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  insightTitle: { fontSize: 13, fontWeight: "800", lineHeight: 18 },
  insightBody: { fontSize: 12, lineHeight: 17, marginTop: 3 },
} as const;
