import { ReactNode } from 'react';

export default function Modal({
  open,
  title,
  onClose,
  children
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="w-full max-w-xl rounded-xl border border-navy-mid bg-navy-dark p-5" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xl font-extrabold">{title}</h3>
          <button className="text-cream-dim hover:text-cream" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
