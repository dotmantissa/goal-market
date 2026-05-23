export default function Ticker({ items }: { items: string[] }) {
  const content = items.length ? items.join('  •  ') : 'No live matches currently';
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <div className="inline-block min-w-full animate-[marqueeTicker_24s_linear_infinite] font-mono text-sm text-cream-dim">
        {content}  •  {content}
      </div>
    </div>
  );
}
