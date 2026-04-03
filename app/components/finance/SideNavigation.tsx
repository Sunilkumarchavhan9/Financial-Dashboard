"use client";

import { useMemo } from "react";
import type { SideSection } from "./types";

type SideNavigationProps = {
  activeSection: SideSection;
  isExpanded: boolean;
  onNavigate: (section: SideSection) => void;
  onToggleExpanded: () => void;
};

type MenuItem = {
  label: string;
  section: SideSection;
};

const MENU_ITEMS: MenuItem[] = [
  { label: "Overview", section: "overview" },
  { label: "Transactions", section: "transactions" },
  { label: "Budgets", section: "budgets" },
  { label: "Cashflow", section: "cashflow" },
  { label: "Reports", section: "reports" },
  { label: "Accounts", section: "accounts" },
  { label: "Settings", section: "settings" },
];

const RAIL_ITEMS: Array<{ key: string; section: SideSection }> = [
  { key: "OV", section: "overview" },
  { key: "TX", section: "transactions" },
  { key: "BD", section: "budgets" },
  { key: "CF", section: "cashflow" },
  { key: "RP", section: "reports" },
  { key: "AC", section: "accounts" },
  { key: "ST", section: "settings" },
];

export function SideNavigation({
  activeSection,
  isExpanded,
  onNavigate,
  onToggleExpanded,
}: SideNavigationProps) {
  const activeLabel = useMemo(
    () => MENU_ITEMS.find((item) => item.section === activeSection)?.label ?? "Overview",
    [activeSection],
  );

  return (
    <aside className="h-full overflow-hidden border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-soft)] transition-all duration-200">
      <div
        className={`grid h-full min-h-0 transition-[grid-template-columns] duration-200 ${
          isExpanded ? "grid-cols-[66px_1fr]" : "grid-cols-[66px_0fr]"
        }`}
      >
        <div className="flex flex-col items-center border-r border-[var(--line)] bg-[var(--chrome)] py-3">
          <button
            type="button"
            onClick={onToggleExpanded}
            className="grid h-9 w-9 place-items-center border border-[var(--line)] bg-[linear-gradient(135deg,var(--surface)_0%,#e8eefd_100%)] text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
            aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
          >
            DB
          </button>

          <div className="mt-4 flex flex-col gap-2">
            {RAIL_ITEMS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.section)}
                className={`grid h-8 w-8 place-items-center border text-[10px] font-semibold transition-colors ${
                  activeSection === item.section
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_4px_14px_rgba(67,97,238,0.35)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {item.key}
              </button>
            ))}
          </div>

          <div className="mt-auto grid h-8 w-8 place-items-center border border-[var(--line)] bg-[var(--surface-alt)] text-xs font-semibold text-[var(--ink)]">
            SK
          </div>
        </div>

        <div
          className={`min-w-0 overflow-hidden transition-opacity duration-150 ${
            isExpanded ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="flex h-full flex-col">
          <div className="border-b border-[var(--line)] p-4">
            <p className="text-xl font-bold tracking-tight text-[var(--ink)]">Finance Workspace</p>
            <div className="mt-2 flex gap-4 text-xs font-semibold text-[var(--text-muted)]">
              <span className="border-b-2 border-[var(--ink)] pb-1 text-[var(--ink)]">
                Personal Dashboard
              </span>
              <span>{activeLabel}</span>
            </div>
          </div>

          <nav className="flex-1 overflow-auto p-3">
            <ul className="space-y-1">
              {MENU_ITEMS.map((item) => {
                const isActive = activeSection === item.section;

                return (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.section)}
                      className={`flex w-full items-center border px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? "border-[var(--line)] bg-[linear-gradient(90deg,var(--surface-alt)_0%,#e9efff_100%)] text-[var(--ink)]"
                          : "border-transparent text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                      }`}
                    >
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-[var(--line)] p-3">
            <div className="border border-[var(--line)] bg-[var(--surface-alt)]">
              <div className="border-b border-[var(--line)] px-3 py-2">
                <p className="text-sm font-semibold text-[var(--ink)]">SunuilKumar Chavhan</p>
                <p className="text-xs text-[var(--text-muted)]">chavhansunilkumar753@gmail.com</p>
              </div>
              <ul className="text-xs text-[var(--ink)]">
                <li className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
                  <span>View profile</span>
                  <span className="text-[var(--text-muted)]">PRF</span>
                </li>
                <li className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
                  <span>Notification settings</span>
                  <span className="text-[var(--text-muted)]">ON</span>
                </li>
                <li className="flex items-center justify-between border-b border-[var(--line)] px-3 py-2">
                  <span>Export center</span>
                  <span className="text-[var(--text-muted)]">CSV</span>
                </li>
                <li className="flex items-center justify-between px-3 py-2">
                  <span>Log out</span>
                  <span className="text-[var(--text-muted)]">OUT</span>
                </li>
              </ul>
            </div>
          </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
