import { motion } from "framer-motion";
import { formatCurrency } from "./utils";

type MetricStripProps = {
  label: string;
  value: number;
  baselineLabel: string;
  baselineValue: number;
  progress: number;
  tint: "green" | "blue";
};

type InvoiceHeroProps = {
  overdue: number;
  deposited: number;
  expenses: number;
  motionOffset?: number;
};

function MetricStrip({
  label,
  value,
  baselineLabel,
  baselineValue,
  progress,
  tint,
}: MetricStripProps) {
  const safeProgress = Math.min(Math.max(progress, 8), 100);

  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>{label}</span>
        <span className="font-semibold text-[var(--ink)]">{formatCurrency(value)}</span>
      </div>
      <div className="h-4 overflow-hidden rounded-none border border-[var(--line)] bg-[repeating-linear-gradient(135deg,#f8f8f8_0,#f8f8f8_6px,#efefef_6px,#efefef_12px)]">
        <motion.div
          className={`h-full rounded-none ${
            tint === "green"
              ? "bg-[linear-gradient(90deg,#8dfd2f_0%,#b8ff7f_32%,transparent_95%)]"
              : "bg-[linear-gradient(90deg,#4f63ff_0%,#8ea0ff_32%,transparent_95%)]"
          }`}
          initial={{ width: "0%" }}
          whileInView={{ width: `${safeProgress}%` }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[var(--ink)]">{baselineLabel}</span>
        <span className="text-[var(--text-muted)]">{formatCurrency(baselineValue)}</span>
      </div>
    </motion.div>
  );
}

export function InvoiceHero({
  overdue,
  deposited,
  expenses,
  motionOffset = 0,
}: InvoiceHeroProps) {
  const overdueTarget = Math.max(expenses, overdue);
  const depositedTarget = Math.max(overdue + deposited, deposited);
  const translateY = Math.max(-20, Math.min(0, -motionOffset * 0.08));
  const scale = 1 - Math.min(0.02, motionOffset * 0.00025);

  return (
    <motion.section
      className="rounded-none border border-[var(--line)] bg-[linear-gradient(180deg,var(--surface)_0%,#fbfcff_100%)] p-6 shadow-[var(--shadow-soft)] transition-transform duration-200 will-change-transform"
      style={{ transform: `translateY(${translateY}px) scale(${scale})` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="grid gap-6 lg:grid-cols-[180px_1fr] lg:items-center">
        <motion.h1
          className="text-5xl font-bold leading-none tracking-tight text-[var(--ink)]"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          Invoices
        </motion.h1>
        <div className="grid gap-4 md:grid-cols-2">
          <MetricStrip
            label="Unpaid 365 days"
            value={overdue}
            baselineLabel="Overdue"
            baselineValue={overdueTarget}
            progress={(overdue / overdueTarget) * 100}
            tint="green"
          />
          <MetricStrip
            label="Last 30 days"
            value={deposited}
            baselineLabel="Deposited"
            baselineValue={depositedTarget}
            progress={(deposited / depositedTarget) * 100}
            tint="blue"
          />
        </div>
      </div>
    </motion.section>
  );
}

