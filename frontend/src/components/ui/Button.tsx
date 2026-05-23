import { ButtonHTMLAttributes } from 'react';

export default function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} className={`ripple rounded-lg px-4 py-2 font-semibold transition ${className}`} />;
}
