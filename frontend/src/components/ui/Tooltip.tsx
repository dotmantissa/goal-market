import { ReactNode } from 'react';

export default function Tooltip({ children, label }: { children: ReactNode; label: string }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-navy-mid bg-navy-dark px-2 py-1 text-xs text-cream-dim group-hover:block">
        {label}
      </span>
    </span>
  );
}
