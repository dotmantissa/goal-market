export default function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`rounded-xl bg-gradient-to-r from-navy-dark via-navy-mid to-navy-dark bg-[length:200%_100%] animate-[shimmer_1.5s_linear_infinite] ${className}`} />;
}
