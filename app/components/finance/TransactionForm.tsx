import { motion } from "framer-motion";
import type { TransactionDraft, TransactionType } from "./types";

type TransactionFormProps = {
  draft: TransactionDraft;
  editingId: string | null;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  setDraft: React.Dispatch<React.SetStateAction<TransactionDraft>>;
};

export function TransactionForm({
  draft,
  editingId,
  onClose,
  onSubmit,
  setDraft,
}: TransactionFormProps) {
  return (
    <motion.form
      key={editingId ?? "new"}
      onSubmit={onSubmit}
      className="mt-5 rounded-none border border-[var(--line)] bg-[linear-gradient(180deg,var(--surface-alt)_0%,#edf2ff_100%)] p-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.26, ease: "easeOut" }}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-[var(--text-strong)]">
          {editingId ? "Edit Transaction" : "New Transaction"}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-medium text-[var(--text-muted)]"
        >
          Cancel
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
        <input
          required
          type="date"
          className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={draft.date}
          onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))}
        />
        <input
          required
          type="text"
          placeholder="Description"
          className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={draft.description}
          onChange={(event) =>
            setDraft((current) => ({
              ...current,
              description: event.target.value,
            }))
          }
        />
        <input
          required
          type="text"
          placeholder="Category"
          className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={draft.category}
          onChange={(event) =>
            setDraft((current) => ({ ...current, category: event.target.value }))
          }
        />
        <select
          className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={draft.type}
          onChange={(event) =>
            setDraft((current) => ({
              ...current,
              type: event.target.value as TransactionType,
            }))
          }
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input
          required
          min={1}
          step={1}
          type="number"
          placeholder="Amount"
          className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--text-strong)] focus:border-[var(--accent)] focus:outline-none"
          value={draft.amount === 0 ? "" : draft.amount}
          onChange={(event) =>
            setDraft((current) => ({
              ...current,
              amount: Number(event.target.value),
            }))
          }
        />
      </div>
      <button
        type="submit"
        className="mt-3 rounded-none bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(67,97,238,0.28)] transition-colors hover:bg-[var(--accent-strong)]"
      >
        {editingId ? "Update Transaction" : "Save Transaction"}
      </button>
    </motion.form>
  );
}

