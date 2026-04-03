type InsightsCardProps = {
  title: string;
  value: string;
  note: string;
};

export function InsightsCard({ title, value, note }: InsightsCardProps) {
  return (
    <article className="relative overflow-hidden rounded-none border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)]">
      <div className="absolute right-0 top-0 h-full w-1 bg-[linear-gradient(180deg,var(--accent)_0%,rgba(67,97,238,0.18)_100%)]" />
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">{title}</p>
      <p className="mt-3 text-3xl font-bold text-[var(--text-strong)]">{value}</p>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{note}</p>
    </article>
  );
}

