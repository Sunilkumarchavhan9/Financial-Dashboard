type SummaryCardProps = {
  title: string;
  value: string;
  subtitle: string;
  tone: "neutral" | "income" | "expense";
};

export function SummaryCard({ title, value, subtitle, tone }: SummaryCardProps) {
  const toneClass =
    tone === "income"
      ? "text-[var(--income)]"
      : tone === "expense"
        ? "text-[var(--expense)]"
        : "text-[var(--text-strong)]";

  return (
    <article className="relative overflow-hidden rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
      <div className="absolute left-0 top-0 h-1 w-full bg-[linear-gradient(90deg,var(--accent)_0%,rgba(67,97,238,0.18)_100%)]" />
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
        {title}
      </p>
      <p className={`mt-4 text-4xl font-bold leading-tight ${toneClass}`}>{value}</p>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{subtitle}</p>
    </article>
  );
}

