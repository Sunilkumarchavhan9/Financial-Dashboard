"use client";

import Lenis from "lenis";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { INITIAL_STATE, STORAGE_KEY } from "./finance/data";
import { BankAccountsPanel } from "./finance/BankAccountsPanel";
import { InsightsCard } from "./finance/InsightsCard";
import { InvoiceHero } from "./finance/InvoiceHero";
import { fetchMockTransactions } from "./finance/mockApi";
import { SalesPanel } from "./finance/SalesPanel";
import { SideNavigation } from "./finance/SideNavigation";
import { SpendingBreakdown } from "./finance/SpendingBreakdown";
import { SummaryCard } from "./finance/SummaryCard";
import { TopNavigation } from "./finance/TopNavigation";
import { TransactionsSection } from "./finance/TransactionsSection";
import { TrendChart } from "./finance/TrendChart";
import type {
  Filters,
  Role,
  SideSection,
  Transaction,
  TransactionDraft,
} from "./finance/types";
import {
  createTransactionId,
  dashboardReducer,
  emptyDraft,
  formatCurrency,
  getMonthlyExpenseMap,
  getSpendingBreakdown,
  getSummary,
  getTrendData,
  monthKey,
  monthLabel,
} from "./finance/utils";

export function FinanceDashboard() {
  const [state, dispatch] = useReducer(dashboardReducer, INITIAL_STATE);
  const [activeSection, setActiveSection] = useState<SideSection>("overview");
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TransactionDraft>(emptyDraft);
  const [dataSource, setDataSource] = useState<"mock-api" | "local-storage">("local-storage");
  const [heroMotionOffset, setHeroMotionOffset] = useState(0);
  const panelRef = useRef<HTMLElement | null>(null);
  const panelContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ignore = false;

    const loadState = async () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { role?: Role; transactions?: Transaction[] };

          if (
            parsed &&
            (parsed.role === "viewer" || parsed.role === "admin") &&
            Array.isArray(parsed.transactions)
          ) {
            if (!ignore) {
              dispatch({
                type: "hydrate",
                payload: {
                  role: parsed.role,
                  transactions: parsed.transactions,
                },
              });
              setDataSource("local-storage");
            }
            return;
          }
        }

        const mockTransactions = await fetchMockTransactions();
        if (!ignore) {
          dispatch({
            type: "hydrate",
            payload: {
              role: "viewer",
              transactions: mockTransactions,
            },
          });
          setDataSource("mock-api");
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    };

    loadState();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ role: state.role, transactions: state.transactions }),
    );
  }, [state.role, state.transactions]);

  useEffect(() => {
    const wrapper = panelRef.current;
    const content = panelContentRef.current;

    if (!wrapper || !content) {
      return;
    }

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    let lenis: Lenis | null = null;
    let animationFrame = 0;

    const onNativeScroll = () => {
      setHeroMotionOffset(window.scrollY);
    };

    const startLenis = () => {
      if (lenis) {
        return;
      }

      lenis = new Lenis({
        wrapper,
        content,
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.2,
        lerp: 0.08,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        animationFrame = requestAnimationFrame(raf);
      };

      lenis.on("scroll", ({ scroll }) => {
        setHeroMotionOffset(scroll);
      });

      animationFrame = requestAnimationFrame(raf);
    };

    const stopLenis = () => {
      if (!lenis) {
        return;
      }
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
      lenis = null;
    };

    const syncScrollMode = () => {
      if (desktopQuery.matches) {
        window.removeEventListener("scroll", onNativeScroll);
        startLenis();
      } else {
        stopLenis();
        window.addEventListener("scroll", onNativeScroll, { passive: true });
        onNativeScroll();
      }
    };

    syncScrollMode();

    const onQueryChange = () => {
      syncScrollMode();
    };

    desktopQuery.addEventListener("change", onQueryChange);

    return () => {
      desktopQuery.removeEventListener("change", onQueryChange);
      window.removeEventListener("scroll", onNativeScroll);
      stopLenis();
    };
  }, []);

  const categories = useMemo(() => {
    return [...new Set(state.transactions.map((transaction) => transaction.category))].sort();
  }, [state.transactions]);

  const summary = useMemo(() => getSummary(state.transactions), [state.transactions]);
  const trendData = useMemo(() => getTrendData(state.transactions), [state.transactions]);
  const spendingBreakdown = useMemo(
    () => getSpendingBreakdown(state.transactions),
    [state.transactions],
  );

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = state.filters.query.trim().toLowerCase();
    const fromDate = state.filters.dateFrom || null;
    const toDate = state.filters.dateTo || null;
    const minAmount =
      state.filters.amountMin.trim() === "" ? null : Number(state.filters.amountMin);
    const maxAmount =
      state.filters.amountMax.trim() === "" ? null : Number(state.filters.amountMax);

    const rows = state.transactions.filter((transaction) => {
      const matchesType =
        state.filters.type === "all" || transaction.type === state.filters.type;

      const matchesCategory =
        state.filters.category === "all" || transaction.category === state.filters.category;

      const matchesQuery =
        normalizedQuery.length === 0 ||
        transaction.description.toLowerCase().includes(normalizedQuery) ||
        transaction.category.toLowerCase().includes(normalizedQuery);

      const matchesDateFrom = fromDate === null || transaction.date >= fromDate;
      const matchesDateTo = toDate === null || transaction.date <= toDate;
      const matchesMinAmount = minAmount === null || transaction.amount >= minAmount;
      const matchesMaxAmount = maxAmount === null || transaction.amount <= maxAmount;

      return (
        matchesType &&
        matchesCategory &&
        matchesQuery &&
        matchesDateFrom &&
        matchesDateTo &&
        matchesMinAmount &&
        matchesMaxAmount
      );
    });

    rows.sort((left, right) => {
      if (state.filters.sortBy === "date-desc") {
        return right.date.localeCompare(left.date);
      }
      if (state.filters.sortBy === "date-asc") {
        return left.date.localeCompare(right.date);
      }
      if (state.filters.sortBy === "amount-desc") {
        return right.amount - left.amount;
      }
      return left.amount - right.amount;
    });

    return rows;
  }, [state.filters, state.transactions]);

  const monthlyExpenseMap = useMemo(
    () => getMonthlyExpenseMap(state.transactions),
    [state.transactions],
  );

  const monthlyIncomeMap = useMemo(() => {
    const map = new Map<string, number>();

    state.transactions
      .filter((transaction) => transaction.type === "income")
      .forEach((transaction) => {
        const key = monthKey(transaction.date);
        map.set(key, (map.get(key) ?? 0) + transaction.amount);
      });

    return map;
  }, [state.transactions]);

  const latestMonthData = useMemo(() => {
    const expenseKeys = [...monthlyExpenseMap.keys()].sort();
    const incomeKeys = [...monthlyIncomeMap.keys()].sort();
    const latestKey = [...new Set([...expenseKeys, ...incomeKeys])].sort().at(-1);

    if (!latestKey) {
      return {
        label: "N/A",
        expense: 0,
        income: 0,
      };
    }

    return {
      label: monthLabel(latestKey),
      expense: monthlyExpenseMap.get(latestKey) ?? 0,
      income: monthlyIncomeMap.get(latestKey) ?? 0,
    };
  }, [monthlyExpenseMap, monthlyIncomeMap]);

  const monthlyComparison = useMemo(() => {
    const keys = [...monthlyExpenseMap.keys()].sort();
    if (keys.length === 0) {
      return {
        latestLabel: "N/A",
        latestAmount: 0,
        changeText: "No month-over-month comparison yet.",
      };
    }

    const latestKey = keys[keys.length - 1];
    const previousKey = keys[keys.length - 2];
    const latestAmount = monthlyExpenseMap.get(latestKey) ?? 0;
    const previousAmount = previousKey ? monthlyExpenseMap.get(previousKey) ?? 0 : 0;

    if (!previousKey || previousAmount === 0) {
      return {
        latestLabel: monthLabel(latestKey),
        latestAmount,
        changeText: "Previous month data is unavailable.",
      };
    }

    const delta = ((latestAmount - previousAmount) / previousAmount) * 100;
    const trend = delta > 0 ? "higher" : "lower";

    return {
      latestLabel: monthLabel(latestKey),
      latestAmount,
      changeText: `${Math.abs(delta).toFixed(1)}% ${trend} than ${monthLabel(previousKey)}`,
    };
  }, [monthlyExpenseMap]);

  const topCategory = spendingBreakdown[0];
  const savingsRate =
    summary.income > 0 ? ((summary.income - summary.expenses) / summary.income) * 100 : 0;

  const largestExpense = useMemo(() => {
    return state.transactions
      .filter((transaction) => transaction.type === "expense")
      .sort((left, right) => right.amount - left.amount)[0];
  }, [state.transactions]);

  const flaggedReviewCount = useMemo(() => {
    return state.transactions.filter(
      (transaction) => transaction.type === "expense" && transaction.amount >= 300,
    ).length;
  }, [state.transactions]);

  const canEdit = state.role === "admin";

  const beginCreate = () => {
    setDraft(emptyDraft());
    setEditingId(null);
    setIsFormOpen(true);
  };

  const beginEdit = (transaction: Transaction) => {
    setDraft({
      date: transaction.date,
      description: transaction.description,
      amount: transaction.amount,
      category: transaction.category,
      type: transaction.type,
    });
    setEditingId(transaction.id);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setDraft(emptyDraft());
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canEdit) {
      return;
    }

    const payload: Transaction = {
      id: editingId ?? createTransactionId(),
      date: draft.date,
      description: draft.description.trim(),
      amount: Number(draft.amount),
      category: draft.category.trim(),
      type: draft.type,
    };

    if (!payload.description || !payload.category || payload.amount <= 0) {
      return;
    }

    if (editingId) {
      dispatch({ type: "updateTransaction", payload });
    } else {
      dispatch({ type: "addTransaction", payload });
    }

    closeForm();
  };

  const overdueAmount = Math.round(latestMonthData.expense * 0.54);
  const depositedAmount = latestMonthData.income;

  const downloadBlob = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportCsv = () => {
    const header = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = filteredTransactions.map((transaction) => [
      transaction.date,
      transaction.description.replaceAll('"', '""'),
      transaction.category.replaceAll('"', '""'),
      transaction.type,
      transaction.amount.toString(),
    ]);
    const csv = [
      header.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    downloadBlob("transactions-export.csv", csv, "text/csv;charset=utf-8;");
  };

  const exportJson = () => {
    const json = JSON.stringify(filteredTransactions, null, 2);
    downloadBlob("transactions-export.json", json, "application/json;charset=utf-8;");
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)] p-3 sm:p-4">
      <div
        className={`grid gap-4 xl:h-[calc(100vh-2rem)] ${
          isSidebarExpanded ? "xl:grid-cols-[320px_1fr]" : "xl:grid-cols-[78px_1fr]"
        }`}
      >
        <div className="hidden h-full xl:block">
          <SideNavigation
            activeSection={activeSection}
            isExpanded={isSidebarExpanded}
            onNavigate={setActiveSection}
            onToggleExpanded={() => setIsSidebarExpanded((current) => !current)}
          />
        </div>

        <main
          ref={panelRef}
          className="w-full border border-[var(--frame-line)] bg-[linear-gradient(180deg,var(--frame-bg)_0%,#f3f6ff_100%)] p-3 shadow-[var(--frame-shadow)] sm:p-5 lg:p-6 xl:h-full xl:overflow-y-auto"
        >
          <div ref={panelContentRef} className="space-y-4">
            <TopNavigation
              activeSection={activeSection}
              onSectionChange={setActiveSection}
              role={state.role}
              onRoleChange={(role) => dispatch({ type: "setRole", payload: role })}
            />

            {activeSection === "overview" && (
              <>
                <InvoiceHero
                  overdue={overdueAmount}
                  deposited={depositedAmount}
                  expenses={summary.expenses}
                  motionOffset={heroMotionOffset}
                />

              <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                <div className="space-y-4 xl:col-span-5">
                  <SpendingBreakdown data={spendingBreakdown} motionOffset={heroMotionOffset} />
                  <article className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
                    <p className="text-sm font-semibold text-[var(--text-muted)]">
                      Business Spendings
                    </p>
                    <p className="mt-2 text-5xl font-semibold leading-none tracking-tight text-[var(--ink)]">
                      {formatCurrency(summary.expenses)}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {spendingBreakdown.slice(0, 4).map((item, index) => (
                        <div key={item.category} className="rounded-none bg-[var(--surface-alt)] p-3">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2.5 w-2.5 rounded-none ${
                                index % 2 === 0 ? "bg-[var(--lime)]" : "bg-[var(--violet)]"
                              }`}
                            />
                            <p className="truncate text-xs text-[var(--text-muted)]">
                              {item.category}
                            </p>
                          </div>
                          <p className="mt-1 text-lg font-semibold text-[var(--ink)]">
                            {formatCurrency(item.amount)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                </div>

                <div className="xl:col-span-4">
                  <BankAccountsPanel
                    totalBalance={summary.balance}
                    totalIncome={summary.income}
                    reviewCount={flaggedReviewCount}
                    motionOffset={heroMotionOffset * 0.85}
                  />
                </div>

                <div className="xl:col-span-3">
                  <SalesPanel
                    current={latestMonthData.income}
                    target={Math.max(Math.round(latestMonthData.income * 1.35), 1)}
                    monthlyExpense={latestMonthData.expense}
                    motionOffset={heroMotionOffset * 0.7}
                  />
                </div>
              </section>

              <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                <div className="xl:col-span-8">
                  <TrendChart data={trendData} motionOffset={heroMotionOffset * 0.9} />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:col-span-4 xl:grid-cols-1">
                  <SummaryCard
                    title="Total Balance"
                    value={formatCurrency(summary.balance)}
                    subtitle="Net position from all listed transactions"
                    tone="neutral"
                  />
                  <SummaryCard
                    title="Income"
                    value={formatCurrency(summary.income)}
                    subtitle="All income transactions combined"
                    tone="income"
                  />
                  <SummaryCard
                    title="Expenses"
                    value={formatCurrency(summary.expenses)}
                    subtitle="All expense transactions combined"
                    tone="expense"
                  />
                  <InsightsCard
                    title="Highest Spending Category"
                    value={topCategory ? topCategory.category : "N/A"}
                    note={
                      topCategory
                        ? `${formatCurrency(topCategory.amount)} total expenses`
                        : "No expense entries available."
                    }
                  />
                  <InsightsCard
                    title={`Monthly Expense (${monthlyComparison.latestLabel})`}
                    value={formatCurrency(monthlyComparison.latestAmount)}
                    note={monthlyComparison.changeText}
                  />
                  <InsightsCard
                    title="Saving Rate"
                    value={`${savingsRate.toFixed(1)}%`}
                    note={
                      largestExpense
                        ? `Largest expense: ${largestExpense.category} (${formatCurrency(
                            largestExpense.amount,
                          )})`
                        : "No expense entries available."
                    }
                  />
                </div>
              </section>
              </>
            )}

            {activeSection === "transactions" && (
              <TransactionsSection
                canEdit={canEdit}
                roleLabel={state.role}
                filters={state.filters}
                categories={categories}
                rows={filteredTransactions}
                totalRows={state.transactions.length}
                isFormOpen={isFormOpen}
                editingId={editingId}
                draft={draft}
                onAddClick={beginCreate}
                onCloseForm={closeForm}
                onSubmitForm={onSubmit}
                onEditRow={beginEdit}
                setDraft={setDraft}
                onFilterChange={(key: keyof Filters, value: Filters[keyof Filters]) =>
                  dispatch({ type: "setFilter", payload: { key, value } })
                }
                onResetFilters={() => dispatch({ type: "resetFilters" })}
                onExportCsv={exportCsv}
                onExportJson={exportJson}
              />
            )}

          {activeSection === "budgets" && (
            <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-8">
                <SpendingBreakdown data={spendingBreakdown} motionOffset={heroMotionOffset} />
              </div>
              <div className="space-y-4 xl:col-span-4">
                <SummaryCard
                  title="Monthly Expense"
                  value={formatCurrency(monthlyComparison.latestAmount)}
                  subtitle={`Tracked in ${monthlyComparison.latestLabel}`}
                  tone="expense"
                />
                <InsightsCard
                  title="Budget Observation"
                  value={topCategory ? topCategory.category : "N/A"}
                  note={monthlyComparison.changeText}
                />
              </div>
              </section>
            )}

            {activeSection === "cashflow" && (
              <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-8">
                <TrendChart data={trendData} motionOffset={heroMotionOffset * 0.9} />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 xl:col-span-4 xl:grid-cols-1">
                <SummaryCard
                  title="Total Balance"
                  value={formatCurrency(summary.balance)}
                  subtitle="Current net cash position"
                  tone="neutral"
                />
                <SummaryCard
                  title="Income"
                  value={formatCurrency(summary.income)}
                  subtitle="Total inflow"
                  tone="income"
                />
                <SummaryCard
                  title="Expenses"
                  value={formatCurrency(summary.expenses)}
                  subtitle="Total outflow"
                  tone="expense"
                />
              </div>
              </section>
            )}

            {activeSection === "reports" && (
              <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-8">
                <article className="border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
                  <h2 className="text-xl font-semibold text-[var(--ink)]">Export Reports</h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Generate transaction reports using current filters for analysis and audit.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={exportCsv}
                      className="border border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
                    >
                      Download CSV
                    </button>
                    <button
                      type="button"
                      onClick={exportJson}
                      className="border border-[var(--line)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
                    >
                      Download JSON
                    </button>
                  </div>
                </article>
              </div>
              <div className="space-y-4 xl:col-span-4">
                <InsightsCard
                  title="Highest Spending Category"
                  value={topCategory ? topCategory.category : "N/A"}
                  note={
                    topCategory
                      ? `${formatCurrency(topCategory.amount)} total expenses`
                      : "No expense entries available."
                  }
                />
                <InsightsCard
                  title="Saving Rate"
                  value={`${savingsRate.toFixed(1)}%`}
                  note="Savings ratio based on income vs expense totals."
                />
              </div>
              </section>
            )}

          {activeSection === "accounts" && (
            <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <BankAccountsPanel
                  totalBalance={summary.balance}
                  totalIncome={summary.income}
                  reviewCount={flaggedReviewCount}
                  motionOffset={heroMotionOffset * 0.85}
                />
              </div>
              <div className="space-y-4 xl:col-span-5">
                <SalesPanel
                  current={latestMonthData.income}
                  target={Math.max(Math.round(latestMonthData.income * 1.35), 1)}
                  monthlyExpense={latestMonthData.expense}
                  motionOffset={heroMotionOffset * 0.7}
                />
                <SummaryCard
                  title="Total Balance"
                  value={formatCurrency(summary.balance)}
                  subtitle="Across all connected accounts"
                  tone="neutral"
                />
              </div>
              </section>
            )}

            {activeSection === "settings" && (
              <section className="grid grid-cols-1 gap-4 xl:grid-cols-12">
              <div className="xl:col-span-7">
                <article className="border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
                  <h2 className="text-xl font-semibold text-[var(--ink)]">Workspace Settings</h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Configure how your finance workspace behaves for this session.
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div className="border border-[var(--line)] bg-[var(--surface-alt)] p-3">
                      <p className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                        Active Role
                      </p>
                      <p className="mt-1 text-lg font-semibold text-[var(--ink)]">{state.role}</p>
                    </div>
                    <div className="border border-[var(--line)] bg-[var(--surface-alt)] p-3">
                      <p className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)]">
                        Data Source
                      </p>
                      <p className="mt-1 text-lg font-semibold text-[var(--ink)]">{dataSource}</p>
                    </div>
                  </div>
                </article>
              </div>
              <div className="space-y-4 xl:col-span-5">
                <InsightsCard
                  title="Records"
                  value={`${state.transactions.length}`}
                  note="Total transactions currently loaded."
                />
                <InsightsCard
                  title="Filtered View"
                  value={`${filteredTransactions.length}`}
                  note="Transactions matching current filters."
                />
              </div>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

