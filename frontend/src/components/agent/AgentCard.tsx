export default function AgentCard({ confidence = 73 }: { confidence?: number }) {
  const offset = 251 - (confidence / 100) * 251;
  return (
    <svg viewBox="0 0 90 90" className="h-24 w-24">
      <circle cx="45" cy="45" r="40" fill="none" stroke="#004060" strokeWidth="6" />
      <circle
        cx="45"
        cy="45"
        r="40"
        fill="none"
        stroke="#36BA98"
        strokeWidth="6"
        strokeDasharray="251"
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 45 45)"
        style={{ transition: 'stroke-dashoffset 1.2s ease' }}
      />
      <text x="45" y="50" textAnchor="middle" fill="#F1E2D1" fontSize="18" fontWeight="700">{confidence}%</text>
    </svg>
  );
}
