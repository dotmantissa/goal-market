import { useEffect, useState } from 'react';

export default function OddsDisplay({ value }: { value: number }) {
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 300);
    return () => clearTimeout(t);
  }, [value]);

  return <span className={`font-mono text-base ${flash ? 'animate-[oddsFlash_.3s_ease]' : ''}`}>{value.toFixed(2)}x</span>;
}
