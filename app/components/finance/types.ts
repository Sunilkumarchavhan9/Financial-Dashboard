export type Role = "viewer" | "admin";
export type TransactionType = "income" | "expense";
export type SortBy = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";
export type SideSection =
  | "overview"
  | "transactions"
  | "budgets"
  | "cashflow"
  | "reports"
  | "accounts"
  | "settings";

export type Transaction = {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
};

export type Filters = {
  query: string;
  type: "all" | TransactionType;
  category: "all" | string;
  dateFrom: string;
  dateTo: string;
  amountMin: string;
  amountMax: string;
  sortBy: SortBy;
};

export type DashboardState = {
  role: Role;
  transactions: Transaction[];
  filters: Filters;
};

export type DashboardAction =
  | { type: "setRole"; payload: Role }
  | {
      type: "setFilter";
      payload: {
        key: keyof Filters;
        value: Filters[keyof Filters];
      };
    }
  | { type: "resetFilters" }
  | { type: "addTransaction"; payload: Transaction }
  | { type: "updateTransaction"; payload: Transaction }
  | { type: "hydrate"; payload: Pick<DashboardState, "role" | "transactions"> };

export type TrendPoint = {
  month: string;
  value: number;
};

export type BreakdownPoint = {
  category: string;
  amount: number;
  percentage: number;
};

export type TransactionDraft = Omit<Transaction, "id">;
