import { ReactNode } from 'react';
import { useRipple } from '../../hooks/useRipple';

export default function Ripple({
  children,
  className = '',
  tone = 'teal'
}: {
  children: ReactNode;
  className?: string;
  tone?: 'teal' | 'cream';
}) {
  const ripple = useRipple(tone);
  return (
    <span className={className} onClick={ripple}>
      {children}
    </span>
  );
}
