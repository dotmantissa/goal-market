export default function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-gradient-to-r from-navy-dark via-navy-mid to-navy-dark bg-[length:200%_100%] ${className}`} />;
}
