import { motion } from "framer-motion";
import type { Role, SideSection } from "./types";

type TopNavigationProps = {
  activeSection: SideSection;
  onSectionChange: (section: SideSection) => void;
  role: Role;
  onRoleChange: (role: Role) => void;
};

const SECTION_OPTIONS: Array<{ value: SideSection; label: string }> = [
  { value: "overview", label: "Overview" },
  { value: "transactions", label: "Transactions" },
  { value: "budgets", label: "Budgets" },
  { value: "cashflow", label: "Cashflow" },
  { value: "reports", label: "Reports" },
  { value: "accounts", label: "Accounts" },
  { value: "settings", label: "Settings" },
];

export function TopNavigation({
  activeSection,
  onSectionChange,
  role,
  onRoleChange,
}: TopNavigationProps) {
  return (
    <motion.header
      className="rounded-none border border-[var(--line)] bg-[var(--chrome)] px-4 py-3 shadow-[var(--shadow-soft)]"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex flex-wrap items-center gap-3">
        <motion.div
          className="flex items-center gap-2 border-r border-[var(--line)] pr-4"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
        >
          <motion.div
            className="grid h-9 w-9 place-items-center rounded-none bg-[var(--ink)] text-xs font-bold tracking-wide text-[var(--surface)]"
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
          >
            DB
          </motion.div>
          <div>
            <p className="text-sm font-semibold text-[var(--ink)]">Financial Dashboard</p>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Workspace Control
            </p>
          </div>
        </motion.div>

        <div className="flex-1" />

        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, delay: 0.14, ease: "easeOut" }}
        >
          <select
            className="rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)] outline-none transition-colors hover:border-[var(--accent)] focus:border-[var(--accent)]"
            value={role}
            onChange={(event) => onRoleChange(event.target.value as Role)}
            aria-label="Select role"
          >
            <option value="viewer">viewer</option>
            <option value="admin">admin</option>
          </select>
        </motion.div>
      </div>

      <motion.div
        className="mt-3 xl:hidden"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.16, ease: "easeOut" }}
      >
        <label
          htmlFor="mobile-section-select"
          className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]"
        >
          Section
        </label>
        <select
          id="mobile-section-select"
          className="w-full rounded-none border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text-strong)] outline-none transition-colors hover:border-[var(--accent)] focus:border-[var(--accent)]"
          value={activeSection}
          onChange={(event) => onSectionChange(event.target.value as SideSection)}
          aria-label="Select dashboard section"
        >
          {SECTION_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </motion.div>
    </motion.header>
  );
}
