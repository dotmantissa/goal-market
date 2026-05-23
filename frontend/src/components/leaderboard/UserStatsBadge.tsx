import Badge from '../ui/Badge';

export default function UserStatsBadge({ label, value }: { label: string; value: string }) {
  return <Badge tone="default">{label}: {value}</Badge>;
}
