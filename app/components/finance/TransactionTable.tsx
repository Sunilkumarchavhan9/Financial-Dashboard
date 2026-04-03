import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Transaction } from "./types";
import { formatCurrency, formatDate } from "./utils";

type TransactionTableProps = {
  canEdit: boolean;
  rows: Transaction[];
  onEdit: (transaction: Transaction) => void;
};

export function TransactionTable({ canEdit, rows, onEdit }: TransactionTableProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mt-5 overflow-x-auto"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.28, ease: "easeOut" }}
    >
      <table className="min-w-full border-separate border-spacing-y-2">
        <thead>
          <tr className="text-left text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
            <th className="px-3 py-2">Date</th>
            <th className="px-3 py-2">Description</th>
            <th className="px-3 py-2">Category</th>
            <th className="px-3 py-2">Type</th>
            <th className="px-3 py-2 text-right">Amount</th>
            {canEdit && <th className="px-3 py-2 text-right">Action</th>}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence initial={false} mode="popLayout">
            {rows.length === 0 ? (
              <motion.tr
                key="empty"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.24, ease: "easeOut" }}
              >
                <td
                  colSpan={canEdit ? 6 : 5}
                  className="rounded-none bg-[var(--surface-alt)] px-3 py-8 text-center text-sm text-[var(--text-muted)]"
                >
                  No transactions match your current filters.
                </td>
              </motion.tr>
            ) : (
              rows.map((transaction, index) => (
                <motion.tr
                  layout
                  key={transaction.id}
                  className="rounded-none bg-[var(--surface-alt)] transition-colors hover:bg-[#eaf0ff]"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.24,
                    delay: shouldReduceMotion ? 0 : Math.min(index, 10) * 0.016,
                    ease: "easeOut",
                  }}
                >
                  <td className="rounded-none px-3 py-3 text-sm text-[var(--text-strong)]">
                    {formatDate(transaction.date)}
                  </td>
                  <td className="px-3 py-3 text-sm text-[var(--text-strong)]">
                    {transaction.description}
                  </td>
                  <td className="px-3 py-3 text-sm text-[var(--text-muted)]">
                    {transaction.category}
                  </td>
                  <td className="px-3 py-3 text-sm">
                    <span
                      className={`rounded-none px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                        transaction.type === "income"
                          ? "bg-[color:rgba(22,163,74,0.15)] text-[var(--income)]"
                          : "bg-[color:rgba(194,65,12,0.16)] text-[var(--expense)]"
                      }`}
                    >
                      {transaction.type}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-sm text-[var(--text-strong)]">
                    {formatCurrency(transaction.amount)}
                  </td>
                  {canEdit && (
                    <td className="rounded-none px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onEdit(transaction)}
                        className="rounded-none border border-[var(--line)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:bg-[var(--surface)]"
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </motion.tr>
              ))
            )}
          </AnimatePresence>
        </tbody>
      </table>
    </motion.div>
  );
}

