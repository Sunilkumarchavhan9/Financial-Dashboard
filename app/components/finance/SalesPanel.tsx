import { motion } from "framer-motion";
import { formatCurrency } from "./utils";

type SalesPanelProps = {
  current: number;
  target: number;
  monthlyExpense: number;
  motionOffset?: number;
};

export function SalesPanel({
  current,
  target,
  monthlyExpense,
  motionOffset = 0,
}: SalesPanelProps) {
  const progress = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const lift = Math.max(-10, -motionOffset * 0.03);

  return (
    <motion.section
      className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-transform duration-200 will-change-transform"
      style={{ transform: `translateY(${lift}px)` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[var(--ink)]">Sales</h3>
        <motion.span
          className="rounded-none border border-[var(--line)] px-3 py-1 text-xs text-[var(--text-muted)]"
          whileHover={{ borderColor: "var(--accent)", color: "var(--ink)" }}
          transition={{ duration: 0.2 }}
        >
          This quarter
        </motion.span>
      </div>

      <motion.p
        className="text-4xl font-semibold leading-none text-[var(--ink)]"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.32, delay: 0.05, ease: "easeOut" }}
      >
        {formatCurrency(current)}
      </motion.p>
      <p className="mt-1 text-xs text-[var(--text-muted)]">Current quarter</p>

      <div className="mt-5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-muted)]">Progress</span>
          <span className="font-semibold text-[var(--ink)]">{progress.toFixed(0)}%</span>
        </div>
        <div className="h-20 overflow-hidden rounded-none border border-[var(--line)] bg-[repeating-linear-gradient(135deg,#f5f7fd_0,#f5f7fd_7px,#ebeff9_7px,#ebeff9_14px)]">
          <motion.div
            className="h-full bg-[linear-gradient(180deg,#4f63ff_0%,#7f8fff_35%,#b7c0ff_100%)]"
            initial={{ width: "0%" }}
            whileInView={{ width: `${Math.max(progress, 8)}%` }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <motion.div
          className="rounded-none bg-[var(--surface-alt)] p-3"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.3, delay: 0.12, ease: "easeOut" }}
        >
          <p className="text-xs text-[var(--text-muted)]">Target</p>
          <p className="mt-1 text-lg font-semibold text-[var(--ink)]">{formatCurrency(target)}</p>
        </motion.div>
        <motion.div
          className="rounded-none bg-[var(--surface-alt)] p-3"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.3, delay: 0.18, ease: "easeOut" }}
        >
          <p className="text-xs text-[var(--text-muted)]">Monthly spend</p>
          <p className="mt-1 text-lg font-semibold text-[var(--ink)]">{formatCurrency(monthlyExpense)}</p>
        </motion.div>
      </div>
    </motion.section>
  );
}

