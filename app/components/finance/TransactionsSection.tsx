import { AnimatePresence, motion } from "framer-motion";
import { TransactionForm } from "./TransactionForm";
import { TransactionTable } from "./TransactionTable";
import type { Filters, SortBy, Transaction, TransactionDraft } from "./types";

type TransactionsSectionProps = {
  canEdit: boolean;
  roleLabel: string;
  filters: Filters;
  categories: string[];
  rows: Transaction[];
  totalRows: number;
  isFormOpen: boolean;
  editingId: string | null;
  draft: TransactionDraft;
  onAddClick: () => void;
  onCloseForm: () => void;
  onSubmitForm: (event: React.FormEvent<HTMLFormElement>) => void;
  onEditRow: (transaction: Transaction) => void;
  setDraft: React.Dispatch<React.SetStateAction<TransactionDraft>>;
  onFilterChange: (key: keyof Filters, value: Filters[keyof Filters]) => void;
  onResetFilters: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
};

export function TransactionsSection({
  canEdit,
  roleLabel,
  filters,
  categories,
  rows,
  totalRows,
  isFormOpen,
  editingId,
  draft,
  onAddClick,
  onCloseForm,
  onSubmitForm,
  onEditRow,
  setDraft,
  onFilterChange,
  onResetFilters,
  onExportCsv,
  onExportJson,
}: TransactionsSectionProps) {
  return (
    <motion.section
      className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] sm:p-6"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <motion.div
        className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.06, ease: "easeOut" }}
      >
        <div>
          <h2 className="text-2xl font-bold text-[var(--text-strong)]">Transactions</h2>
          <p className="text-sm text-[var(--text-muted)]">
            Filter, search, and sort entries across income and expense records.
          </p>
        </div>
        <motion.div
          className="flex flex-wrap items-center gap-2"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="rounded-none bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]"
            variants={{
              hidden: { opacity: 0, y: 5 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            {roleLabel}
          </motion.span>
          <motion.button
            type="button"
            onClick={onExportCsv}
            className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            variants={{
              hidden: { opacity: 0, y: 5 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
          >
            Export CSV
          </motion.button>
          <motion.button
            type="button"
            onClick={onExportJson}
            className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            variants={{
              hidden: { opacity: 0, y: 5 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -1 }}
            transition={{ duration: 0.2 }}
          >
            Export JSON
          </motion.button>
          {canEdit && (
            <motion.button
              type="button"
              onClick={onAddClick}
              className="rounded-none bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-strong)]"
              variants={{
                hidden: { opacity: 0, y: 5 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -1 }}
              transition={{ duration: 0.2 }}
            >
              Add Transaction
            </motion.button>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-3 md:grid-cols-4"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.1, ease: "easeOut" }}
      >
        <input
          type="text"
          placeholder="Search description or category"
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none md:col-span-2"
          value={filters.query}
          onChange={(event) => onFilterChange("query", event.target.value)}
        />
        <select
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.type}
          onChange={(event) => onFilterChange("type", event.target.value as Filters["type"])}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.category}
          onChange={(event) => onFilterChange("category", event.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </motion.div>

      <motion.div
        className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-4"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.14, ease: "easeOut" }}
      >
        <input
          type="date"
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.dateFrom}
          onChange={(event) => onFilterChange("dateFrom", event.target.value)}
        />
        <input
          type="date"
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.dateTo}
          onChange={(event) => onFilterChange("dateTo", event.target.value)}
        />
        <input
          type="number"
          min={0}
          placeholder="Min Amount"
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.amountMin}
          onChange={(event) => onFilterChange("amountMin", event.target.value)}
        />
        <input
          type="number"
          min={0}
          placeholder="Max Amount"
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          value={filters.amountMax}
          onChange={(event) => onFilterChange("amountMax", event.target.value)}
        />
      </motion.div>

      <motion.div
        className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.18, ease: "easeOut" }}
      >
        <select
          className="w-full rounded-none border border-[var(--line)] bg-[var(--surface-alt)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none sm:w-56"
          value={filters.sortBy}
          onChange={(event) => onFilterChange("sortBy", event.target.value as SortBy)}
        >
          <option value="date-desc">Sort: Newest first</option>
          <option value="date-asc">Sort: Oldest first</option>
          <option value="amount-desc">Sort: Amount high to low</option>
          <option value="amount-asc">Sort: Amount low to high</option>
        </select>
        <button
          type="button"
          onClick={onResetFilters}
          className="rounded-none border border-[var(--line)] px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-alt)]"
        >
          Clear Filters
        </button>
      </motion.div>
      <motion.p
        className="mt-2 text-xs text-[var(--text-muted)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, delay: 0.2 }}
      >
        Showing {rows.length} of {totalRows} transactions
      </motion.p>

      <AnimatePresence mode="wait">
        {isFormOpen && canEdit && (
          <TransactionForm
            draft={draft}
            editingId={editingId}
            onClose={onCloseForm}
            onSubmit={onSubmitForm}
            setDraft={setDraft}
          />
        )}
      </AnimatePresence>

      {!canEdit && (
        <motion.p
          className="mt-4 rounded-none bg-[var(--surface-alt)] px-3 py-2 text-sm text-[var(--text-muted)]"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          Viewer role is read-only. Switch to Admin to add or edit transactions.
        </motion.p>
      )}

      <TransactionTable canEdit={canEdit} rows={rows} onEdit={onEditRow} />
    </motion.section>
  );
}

