import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type MovementType = "income" | "expense";

export type BudgetMovement = {
  id: string;
  type: MovementType;
  amount: number;
  category: string;
  description: string;
  date: string;
};

export type BudgetLimit = {
  month: string;
  category: string;
  limit: number;
};

export type SavingsGoal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  color: string;
};

export type RecurringExpense = {
  id: string;
  amount: number;
  category: string;
  description: string;
  dayOfMonth: number;
  active: boolean;
};

export type BudgetData = {
  version: 2;
  movements: BudgetMovement[];
  budgets: BudgetLimit[];
  goals: SavingsGoal[];
  recurring: RecurringExpense[];
};

export type CategoryRow = {
  category: string;
  spent: number;
  limit: number;
  remaining: number;
  percentage: number;
};

export type TrendPoint = {
  month: string;
  label: string;
  income: number;
  expense: number;
};

export const EXPENSE_CATEGORIES = [
  "Comer fuera",
  "Vivienda",
  "Transporte",
  "Ocio",
  "Salud",
  "Compras",
  "Otros",
];

export const INCOME_CATEGORIES = ["Sueldo", "Freelance", "Otros ingresos"];

const STORAGE_KEY = "alcancia-movil.local.v1";

const pad = (value: number) => String(value).padStart(2, "0");

export function monthKey(date: Date | string = new Date()) {
  const parsed = typeof date === "string" ? new Date(`${date}T12:00:00`) : date;
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}`;
}

export function monthFromKey(value: string) {
  const [year, month] = value.split("-").map(Number);
  return new Date(year, month - 1, 1);
}

export function shiftMonth(value: string, offset: number) {
  const date = monthFromKey(value);
  date.setMonth(date.getMonth() + offset);
  return monthKey(date);
}

export function monthLabel(value: string) {
  return new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" })
    .format(monthFromKey(value))
    .replace(/^./, (letter) => letter.toUpperCase());
}

export function shortDate(value: string) {
  return new Intl.DateTimeFormat("es-MX", { day: "2-digit", month: "short" })
    .format(new Date(`${value}T12:00:00`))
    .replace(".", "");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value);
}

export function isValidIsoDate(value: string | undefined) {
  if (!value) return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function isValidMonthKey(value: string) {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

function id(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createSeedData(): BudgetData {
  return { version: 2, movements: [], budgets: [], goals: [], recurring: [] };
}

function normalizeData(raw: unknown): BudgetData | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Partial<BudgetData>;
  if (!Array.isArray(candidate.movements) || !Array.isArray(candidate.budgets)) return null;
  const movements = candidate.movements.filter((item): item is BudgetMovement => {
    if (!item || typeof item !== "object") return false;
    const movement = item as BudgetMovement;
    return Boolean(movement.id && movement.category?.trim() && movement.description?.trim() && isValidIsoDate(movement.date)) &&
      (movement.type === "income" || movement.type === "expense") &&
      Number.isFinite(Number(movement.amount)) && Number(movement.amount) > 0;
  }).map((item) => ({ ...item, amount: Number(item.amount), category: item.category.trim(), description: item.description.trim() }));
  const budgets = candidate.budgets.filter((item): item is BudgetLimit => {
    if (!item || typeof item !== "object") return false;
    const budget = item as BudgetLimit;
    return Boolean(isValidMonthKey(budget.month) && budget.category?.trim()) && Number.isFinite(Number(budget.limit)) && Number(budget.limit) >= 0;
  }).map((item) => ({ ...item, category: item.category.trim(), limit: Number(item.limit) }));
  const goals = (Array.isArray(candidate.goals) ? candidate.goals : []).filter((item): item is SavingsGoal => {
    if (!item || typeof item !== "object") return false;
    const goal = item as SavingsGoal;
    return Boolean(goal.id && goal.name?.trim()) && Number(goal.target) > 0 && Number(goal.saved) >= 0;
  }).map((item) => ({ ...item, name: item.name.trim(), target: Number(item.target), saved: Number(item.saved), color: item.color || "#7CFFCB" }));
  const recurring = (Array.isArray(candidate.recurring) ? candidate.recurring : []).filter((item): item is RecurringExpense => {
    if (!item || typeof item !== "object") return false;
    const expense = item as RecurringExpense;
    return Boolean(expense.id && expense.category?.trim() && expense.description?.trim()) && Number(expense.amount) > 0 && Number.isInteger(Number(expense.dayOfMonth)) && Number(expense.dayOfMonth) >= 1 && Number(expense.dayOfMonth) <= 28;
  }).map((item) => ({ ...item, amount: Number(item.amount), category: item.category.trim(), description: item.description.trim(), dayOfMonth: Number(item.dayOfMonth), active: item.active !== false }));
  return { version: 2, movements, budgets, goals, recurring };
}

export function getMonthMovements(data: BudgetData, month: string) {
  return data.movements.filter((movement) => monthKey(movement.date) === month);
}

export function getSummary(data: BudgetData, month: string) {
  return getMonthMovements(data, month).reduce(
    (summary, movement) => {
      if (movement.type === "income") summary.income += movement.amount;
      else summary.expense += movement.amount;
      return summary;
    },
    { income: 0, expense: 0 },
  );
}

export function getCategoryRows(data: BudgetData, month: string): CategoryRow[] {
  const movements = getMonthMovements(data, month).filter((movement) => movement.type === "expense");
  const categories = Array.from(new Set([
    ...EXPENSE_CATEGORIES,
    ...movements.map((movement) => movement.category),
    ...data.budgets.filter((budget) => budget.month === month).map((budget) => budget.category),
  ]));
  return categories.map((category) => {
    const spent = movements.filter((movement) => movement.category === category)
      .reduce((total, movement) => total + movement.amount, 0);
    const limit = data.budgets.find((budget) => budget.month === month && budget.category === category)?.limit ?? 0;
    return {
      category,
      spent,
      limit,
      remaining: limit - spent,
      percentage: limit > 0 ? Math.round((spent / limit) * 100) : spent > 0 ? 100 : 0,
    };
  }).sort((a, b) => b.spent - a.spent);
}

export function getTrend(data: BudgetData, currentMonth: string, count = 6): TrendPoint[] {
  return Array.from({ length: count }, (_, index) => {
    const month = shiftMonth(currentMonth, index - count + 1);
    const summary = getSummary(data, month);
    const label = new Intl.DateTimeFormat("es-MX", { month: "short" }).format(monthFromKey(month)).replace(".", "");
    return { month, label: label.slice(0, 3), ...summary };
  });
}

export function getInsight(rows: CategoryRow[]) {
  const over = rows.filter((row) => row.limit > 0 && row.spent > row.limit)
    .sort((a, b) => (b.spent / b.limit) - (a.spent / a.limit))[0];
  if (over) {
    const percent = Math.round(((over.spent - over.limit) / over.limit) * 100);
    return {
      title: `${over.category} está un ${percent} % por encima del presupuesto`,
      body: "Bajar el ritmo aquí te devuelve margen para cerrar el mes con calma.",
      tone: "warning" as const,
    };
  }
  const closest = rows.filter((row) => row.limit > 0 && row.spent > 0)
    .sort((a, b) => (b.spent / b.limit) - (a.spent / a.limit))[0];
  if (closest) {
    const remaining = Math.max(closest.remaining, 0);
    return {
      title: `${closest.category} lleva el ${closest.percentage} % de su límite`,
      body: `${formatCurrency(remaining)} todavía disponible en esta categoría.`,
      tone: "positive" as const,
    };
  }
  return {
    title: "Define tus límites para ver tu ritmo",
    body: "Un presupuesto pequeño por categoría hace que las decisiones sean más fáciles.",
    tone: "neutral" as const,
  };
}

function quoteCsv(value: string | number) {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function exportMovementsCsv(data: BudgetData) {
  const rows = data.movements.map((movement) => [movement.id, movement.type, movement.amount, movement.category, movement.description, movement.date]);
  return [["id", "type", "amount", "category", "description", "date"], ...rows]
    .map((row) => row.map(quoteCsv).join(","))
    .join("\n");
}

export function exportBudgetsCsv(data: BudgetData) {
  const rows = data.budgets.map((budget) => [budget.month, budget.category, budget.limit]);
  return [["month", "category", "limit"], ...rows]
    .map((row) => row.map(quoteCsv).join(","))
    .join("\n");
}

export type CsvImportResult = {
  rows: BudgetMovement[];
  errors: string[];
  totalRows: number;
};

function parseCsvRows(text: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value.trim());
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  if (value || row.length) {
    row.push(value.trim());
    if (row.some(Boolean)) rows.push(row);
  }
  return rows;
}

export function validateMovementCsv(text: string): CsvImportResult {
  const rows = parseCsvRows(text);
  if (!rows.length) return { rows: [], errors: ["El archivo está vacío."], totalRows: 0 };
  const header = rows[0].map((item) => item.toLowerCase());
  const required = ["type", "amount", "category", "description", "date"];
  const missing = required.filter((field) => !header.includes(field));
  if (missing.length) {
    return { rows: [], errors: [`Faltan columnas: ${missing.join(", ")}.`], totalRows: Math.max(rows.length - 1, 0) };
  }
  const indexOf = (field: string) => header.indexOf(field);
  const valid: BudgetMovement[] = [];
  const errors: string[] = [];
  rows.slice(1).forEach((row, index) => {
    const line = index + 2;
    const typeValue = row[indexOf("type")]?.toLowerCase();
    const type = typeValue === "income" || typeValue === "ingreso" ? "income" : typeValue === "expense" || typeValue === "gasto" ? "expense" : null;
    const amount = Number(row[indexOf("amount")]?.replace(/[$€\s]/g, "").replace(",", "."));
    const category = row[indexOf("category")]?.trim();
    const description = row[indexOf("description")]?.trim();
    const date = row[indexOf("date")]?.trim();
    if (!type) errors.push(`Fila ${line}: tipo debe ser income o expense.`);
    if (!Number.isFinite(amount) || amount <= 0) errors.push(`Fila ${line}: importe no válido.`);
    if (!category) errors.push(`Fila ${line}: falta categoría.`);
    if (!isValidIsoDate(date)) errors.push(`Fila ${line}: fecha usa YYYY-MM-DD y debe existir.`);
    if (type && Number.isFinite(amount) && amount > 0 && category && isValidIsoDate(date)) {
      valid.push({ id: id("import"), type, amount, category, description: description || "Importado desde CSV", date });
    }
  });
  return { rows: valid, errors, totalRows: Math.max(rows.length - 1, 0) };
}

type BudgetContextValue = {
  data: BudgetData;
  isHydrated: boolean;
  addMovement: (movement: Omit<BudgetMovement, "id">) => void;
  updateMovement: (movement: BudgetMovement) => void;
  deleteMovement: (id: string) => void;
  upsertBudget: (budget: BudgetLimit) => void;
  importMovements: (rows: BudgetMovement[]) => void;
  addGoal: (goal: Omit<SavingsGoal, "id">) => void;
  updateGoal: (goal: SavingsGoal) => void;
  deleteGoal: (id: string) => void;
  addRecurring: (expense: Omit<RecurringExpense, "id">) => void;
  updateRecurring: (expense: RecurringExpense) => void;
  deleteRecurring: (id: string) => void;
  duplicateMovement: (movement: BudgetMovement) => void;
};

const BudgetContext = createContext<BudgetContextValue | null>(null);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<BudgetData>(() => createSeedData());
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (!mounted) return;
      const parsed = stored ? normalizeData(JSON.parse(stored)) : null;
      if (parsed) setData(parsed);
      setIsHydrated(true);
    }).catch(() => {
      if (mounted) setIsHydrated(true);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => undefined);
  }, [data, isHydrated]);

  const value = useMemo<BudgetContextValue>(() => ({
    data,
    isHydrated,
    addMovement: (movement) => setData((current) => ({ ...current, movements: [{ ...movement, id: id("movement") }, ...current.movements] })),
    updateMovement: (movement) => setData((current) => ({ ...current, movements: current.movements.map((item) => item.id === movement.id ? movement : item) })),
    deleteMovement: (movementId) => setData((current) => ({ ...current, movements: current.movements.filter((item) => item.id !== movementId) })),
    upsertBudget: (budget) => setData((current) => ({
      ...current,
      budgets: [...current.budgets.filter((item) => !(item.month === budget.month && item.category === budget.category)), budget],
    })),
    importMovements: (rows) => setData((current) => ({ ...current, movements: [...rows, ...current.movements] })),
    addGoal: (goal) => setData((current) => ({ ...current, goals: [...current.goals, { ...goal, id: id("goal") }] })),
    updateGoal: (goal) => setData((current) => ({ ...current, goals: current.goals.map((item) => item.id === goal.id ? goal : item) })),
    deleteGoal: (goalId) => setData((current) => ({ ...current, goals: current.goals.filter((item) => item.id !== goalId) })),
    addRecurring: (expense) => setData((current) => ({ ...current, recurring: [...current.recurring, { ...expense, id: id("recurring") }] })),
    updateRecurring: (expense) => setData((current) => ({ ...current, recurring: current.recurring.map((item) => item.id === expense.id ? expense : item) })),
    deleteRecurring: (expenseId) => setData((current) => ({ ...current, recurring: current.recurring.filter((item) => item.id !== expenseId) })),
    duplicateMovement: (movement) => setData((current) => ({ ...current, movements: [{ ...movement, id: id("movement"), description: `${movement.description} · copia`, date: new Date().toISOString().slice(0, 10) }, ...current.movements] })),
  }), [data, isHydrated]);

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) throw new Error("useBudget debe usarse dentro de BudgetProvider");
  return context;
}
