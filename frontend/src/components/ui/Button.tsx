import { ButtonHTMLAttributes } from 'react';
import { useRipple } from '../../hooks/useRipple';

type Variant = 'primary' | 'secondary' | 'ghost';

export default function Button({
  className = '',
  variant = 'secondary',
  onClick,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const ripple = useRipple(variant === 'primary' ? 'cream' : 'teal');
  const variantClasses =
    variant === 'primary'
      ? 'bg-teal text-white hover:bg-teal-dim border border-teal'
      : variant === 'ghost'
        ? 'bg-transparent text-cream border border-navy-mid hover:bg-navy-mid/40'
        : 'bg-navy-dark text-cream border border-navy-mid hover:bg-navy-mid/50';

  return (
    <button
      {...props}
      onClick={(e) => {
        ripple(e);
        onClick?.(e);
      }}
      className={`rounded-lg px-4 py-2 font-semibold transition ${variantClasses} ${className}`}
    />
  );
}
