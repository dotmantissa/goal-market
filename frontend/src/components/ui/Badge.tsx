export default function Badge({
  children,
  tone = 'default'
}: {
  children: string;
  tone?: 'default' | 'live' | 'upcoming' | 'settled' | 'agent';
}) {
  const cls =
    tone === 'live'
      ? 'bg-danger/15 text-danger border-danger/50'
      : tone === 'upcoming'
        ? 'bg-amber/15 text-amber border-amber/50'
        : tone === 'settled'
          ? 'bg-teal/15 text-teal border-teal/50'
          : tone === 'agent'
            ? 'bg-navy-mid text-teal border-navy-mid'
            : 'bg-navy-mid/50 text-cream-dim border-navy-mid';

  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] ${cls}`}>{children}</span>;
}
