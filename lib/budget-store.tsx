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

export type BudgetData = {
  version: 1;
  movements: BudgetMovement[];
  budgets: BudgetLimit[];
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

const STORAGE_KEY = "presupuestar.local.v1";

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

function isoDate(offset = 0) {
  const value = new Date();
  value.setDate(value.getDate() + offset);
  return value.toISOString().slice(0, 10);
}

export function createSeedData(): BudgetData {
  const current = monthKey();
  const previous = shiftMonth(current, -1);
  const twoAgo = shiftMonth(current, -2);
  const threeAgo = shiftMonth(current, -3);
  const fourAgo = shiftMonth(current, -4);
  const fiveAgo = shiftMonth(current, -5);

  const movements: BudgetMovement[] = [
    { id: id("income"), type: "income", amount: 3200, category: "Sueldo", description: "Nómina mensual", date: isoDate(-2) },
    { id: id("expense"), type: "expense", amount: 198, category: "Comer fuera", description: "Cena con amigos", date: isoDate(-3) },
    { id: id("expense"), type: "expense", amount: 1100, category: "Vivienda", description: "Renta", date: isoDate(-5) },
    { id: id("expense"), type: "expense", amount: 220, category: "Transporte", description: "Gasolina y metro", date: isoDate(-7) },
    { id: id("expense"), type: "expense", amount: 175, category: "Ocio", description: "Concierto", date: isoDate(-10) },
    { id: id("expense"), type: "expense", amount: 90, category: "Salud", description: "Farmacia", date: isoDate(-13) },
    { id: id("expense"), type: "expense", amount: 80, category: "Compras", description: "Casa", date: isoDate(-15) },
    { id: id("income"), type: "income", amount: 3070, category: "Sueldo", description: "Nómina mensual", date: `${previous}-05` },
    { id: id("expense"), type: "expense", amount: 162, category: "Comer fuera", description: "Comidas de trabajo", date: `${previous}-09` },
    { id: id("expense"), type: "expense", amount: 1110, category: "Vivienda", description: "Renta", date: `${previous}-04` },
    { id: id("expense"), type: "expense", amount: 205, category: "Transporte", description: "Transporte", date: `${twoAgo}-13` },
    { id: id("income"), type: "income", amount: 3100, category: "Sueldo", description: "Nómina mensual", date: `${twoAgo}-05` },
    { id: id("expense"), type: "expense", amount: 145, category: "Comer fuera", description: "Comidas", date: `${twoAgo}-15` },
    { id: id("expense"), type: "expense", amount: 1080, category: "Vivienda", description: "Renta", date: `${twoAgo}-04` },
    { id: id("income"), type: "income", amount: 3020, category: "Sueldo", description: "Nómina mensual", date: `${threeAgo}-05` },
    { id: id("expense"), type: "expense", amount: 181, category: "Comer fuera", description: "Comidas", date: `${threeAgo}-14` },
    { id: id("expense"), type: "expense", amount: 1090, category: "Vivienda", description: "Renta", date: `${threeAgo}-04` },
    { id: id("income"), type: "income", amount: 2990, category: "Sueldo", description: "Nómina mensual", date: `${fourAgo}-05` },
    { id: id("expense"), type: "expense", amount: 138, category: "Comer fuera", description: "Comidas", date: `${fourAgo}-11` },
    { id: id("expense"), type: "expense", amount: 1060, category: "Vivienda", description: "Renta", date: `${fourAgo}-04` },
    { id: id("income"), type: "income", amount: 2980, category: "Sueldo", description: "Nómina mensual", date: `${fiveAgo}-05` },
    { id: id("expense"), type: "expense", amount: 152, category: "Comer fuera", description: "Comidas", date: `${fiveAgo}-12` },
    { id: id("expense"), type: "expense", amount: 1050, category: "Vivienda", description: "Renta", date: `${fiveAgo}-04` },
  ];

  const limitByCategory: Record<string, number> = {
    "Comer fuera": 150,
    Vivienda: 1200,
    Transporte: 300,
    Ocio: 250,
    Salud: 180,
    Compras: 240,
    Otros: 150,
  };

  const budgets = Object.entries(limitByCategory).flatMap(([category, limit]) => [
    { month: current, category, limit },
    { month: previous, category, limit },
    { month: twoAgo, category, limit },
  ]);

  return { version: 1, movements, budgets };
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
  return { version: 1, movements, budgets };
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
  }), [data, isHydrated]);

  return <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>;
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) throw new Error("useBudget debe usarse dentro de BudgetProvider");
  return context;
}
