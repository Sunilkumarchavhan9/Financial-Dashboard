import { motion } from "framer-motion";
import type { BreakdownPoint } from "./types";
import { formatCurrency } from "./utils";

type SpendingBreakdownProps = {
  data: BreakdownPoint[];
  motionOffset?: number;
};

export function SpendingBreakdown({ data, motionOffset = 0 }: SpendingBreakdownProps) {
  const lift = Math.max(-20, -motionOffset * 0.05);

  return (
    <motion.div
      className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-transform duration-200 will-change-transform"
      style={{ transform: `translateY(${lift}px)` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <h3 className="text-2xl font-bold text-[var(--text-strong)]">Spending Breakdown</h3>
      <p className="mb-4 text-sm text-[var(--text-muted)]">Expense distribution by category</p>
      {data.length === 0 ? (
        <p className="text-sm text-[var(--text-muted)]">
          Add expense transactions to see category breakdown.
        </p>
      ) : (
        <motion.div
          className="space-y-3"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {data.map((item) => (
            <motion.div
              key={item.category}
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.32, ease: "easeOut" },
                },
              }}
            >
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium text-[var(--text-strong)]">{item.category}</span>
                <span className="font-mono text-[var(--text-muted)]">
                  {formatCurrency(item.amount)} ({item.percentage.toFixed(0)}%)
                </span>
              </div>
              <div className="h-2.5 rounded-none bg-[linear-gradient(90deg,#edf2fb_0%,#f5f7fd_100%)]">
                <motion.div
                  className="h-2.5 rounded-none bg-[linear-gradient(90deg,#8ff726_0%,#b46bff_100%)] transition-[width] duration-500"
                  initial={{ width: "0%" }}
                  whileInView={{ width: `${Math.max(item.percentage, 4)}%` }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

