export default function TeamFlag({ team, flag }: { team: string; flag?: string }) {
  return <span className="inline-flex items-center gap-2"><span>{flag ?? '🏳️'}</span><span className="font-semibold">{team}</span></span>;
}
