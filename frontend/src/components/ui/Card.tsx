import { HTMLAttributes } from 'react';

export default function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`rounded-xl border border-navy-mid bg-navy-dark transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(54,186,152,0.15)] ${className}`} />;
}
