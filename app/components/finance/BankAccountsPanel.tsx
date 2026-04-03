import { motion } from "framer-motion";
import { formatCurrency } from "./utils";

type BankAccountsPanelProps = {
  totalBalance: number;
  totalIncome: number;
  reviewCount: number;
  motionOffset?: number;
};

function DotGauge({ tone }: { tone: "green" | "blue" }) {
  return (
    <motion.div
      className={`h-16 w-16 rounded-none border border-dashed border-[var(--line)] ${
        tone === "green"
          ? "bg-[radial-gradient(circle,#9ff45d_0%,#7adf2e_34%,transparent_65%)]"
          : "bg-[radial-gradient(circle,#7990ff_0%,#5677ff_30%,transparent_62%)]"
      }`}
      initial={{ scale: 0.88, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
      style={{ willChange: "transform" }}
    />
  );
}

export function BankAccountsPanel({
  totalBalance,
  totalIncome,
  reviewCount,
  motionOffset = 0,
}: BankAccountsPanelProps) {
  const bank1 = totalBalance * 0.58;
  const bank2 = totalBalance * 0.42;
  const lift = Math.max(-14, -motionOffset * 0.04);

  return (
    <motion.section
      className="rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] transition-transform duration-200 will-change-transform"
      style={{ transform: `translateY(${lift}px)` }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[var(--ink)]">Bank Accounts</h3>
        <span className="text-xs font-medium text-[var(--text-muted)]">Updated 4 days ago</span>
      </div>

      <div className="space-y-4">
        <motion.div
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] p-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.06, ease: "easeOut" }}
          whileHover={{ y: -2 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-[var(--ink)]">Bank 1</p>
            <p className="text-xs text-[var(--text-muted)]">Primary</p>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Bank Balance</p>
              <p className="text-3xl font-semibold text-[var(--ink)]">{formatCurrency(bank1)}</p>
            </div>
            <DotGauge tone="green" />
          </div>
        </motion.div>

        <motion.div
          className="rounded-none border border-[var(--line)] bg-[var(--surface-alt)] p-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, delay: 0.12, ease: "easeOut" }}
          whileHover={{ y: -2 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold text-[var(--ink)]">Bank 2</p>
            <p className="text-xs text-[var(--text-muted)]">Reserve</p>
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Financial Dashboard</p>
              <p className="text-3xl font-semibold text-[var(--ink)]">{formatCurrency(bank2)}</p>
            </div>
            <DotGauge tone="blue" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-4 grid grid-cols-2 gap-3 rounded-none border border-[var(--line)] p-3"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.32, delay: 0.16, ease: "easeOut" }}
      >
        <div>
          <p className="text-xs text-[var(--text-muted)]">Income tracked</p>
          <p className="text-xl font-semibold text-[var(--ink)]">{formatCurrency(totalIncome)}</p>
        </div>
        <div>
          <p className="text-xs text-[var(--text-muted)]">To review</p>
          <p className="text-xl font-semibold text-[var(--ink)]">{reviewCount}</p>
        </div>
      </motion.div>
    </motion.section>
  );
}
