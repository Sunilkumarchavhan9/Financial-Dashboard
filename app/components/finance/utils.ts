import type {
  BreakdownPoint,
  DashboardAction,
  DashboardState,
  TrendPoint,
  Transaction,
  TransactionDraft,
} from "./types";
import { INITIAL_FILTERS } from "./data";

const CURRENCY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function monthKey(date: string): string {
  return date.slice(0, 7);
}

export function monthLabel(key: string): string {
  const [yearString, monthString] = key.split("-");
  const year = Number(yearString);
  const month = Number(monthString) - 1;
  const date = new Date(year, month, 1);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "2-digit",
  }).format(date);
}

export function formatCurrency(value: number): string {
  return CURRENCY.format(value);
}

export function formatDate(date: string): string {
  return DATE_FORMAT.format(new Date(`${date}T12:00:00`));
}

export function emptyDraft(): TransactionDraft {
  return {
    date: new Date().toISOString().slice(0, 10),
    description: "",
    amount: 0,
    category: "",
    type: "expense",
  };
}

export function createTransactionId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `tx-${Date.now()}`;
}

export function dashboardReducer(
  state: DashboardState,
  action: DashboardAction,
): DashboardState {
  switch (action.type) {
    case "setRole":
      return { ...state, role: action.payload };
    case "setFilter":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.key]: action.payload.value,
        },
      };
    case "resetFilters":
      return { ...state, filters: INITIAL_FILTERS };
    case "addTransaction":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case "updateTransaction":
      return {
        ...state,
        transactions: state.transactions.map((transaction) =>
          transaction.id === action.payload.id ? action.payload : transaction,
        ),
      };
    case "hydrate":
      return {
        ...state,
        role: action.payload.role,
        transactions: action.payload.transactions,
      };
    default:
      return state;
  }
}

export function getSummary(transactions: Transaction[]): {
  income: number;
  expenses: number;
  balance: number;
} {
  const income = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses,
  };
}

export function getTrendData(transactions: Transaction[]): TrendPoint[] {
  const monthlyMap = new Map<string, number>();

  transactions.forEach((transaction) => {
    const key = monthKey(transaction.date);
    const amount = transaction.type === "income" ? transaction.amount : -transaction.amount;
    monthlyMap.set(key, (monthlyMap.get(key) ?? 0) + amount);
  });

  const sortedMonths = [...monthlyMap.keys()].sort();
  let runningBalance = 0;

  return sortedMonths.map((key) => {
    runningBalance += monthlyMap.get(key) ?? 0;
    return {
      month: key,
      value: runningBalance,
    };
  });
}

export function getSpendingBreakdown(transactions: Transaction[]): BreakdownPoint[] {
  const expenseByCategory = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      expenseByCategory.set(
        transaction.category,
        (expenseByCategory.get(transaction.category) ?? 0) + transaction.amount,
      );
    });

  const total = [...expenseByCategory.values()].reduce((sum, amount) => sum + amount, 0);

  return [...expenseByCategory.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: total > 0 ? (amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getMonthlyExpenseMap(transactions: Transaction[]): Map<string, number> {
  const map = new Map<string, number>();

  transactions
    .filter((transaction) => transaction.type === "expense")
    .forEach((transaction) => {
      const key = monthKey(transaction.date);
      map.set(key, (map.get(key) ?? 0) + transaction.amount);
    });

  return map;
}
