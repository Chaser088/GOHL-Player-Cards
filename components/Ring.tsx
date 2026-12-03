const R = 34;
const C = 2 * Math.PI * R;

export function ringColor(value: number): string {
  if (value >= 70) return "var(--good)";
  if (value >= 50) return "var(--mid)";
  return "var(--bad)";
}

export default function Ring({ label, value }: { label: string; value: number }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 80 80" role="img" aria-label={`${label}: ${value}`}>
        <circle cx="40" cy="40" r={R} className="ring-track" />
        <circle
          cx="40"
          cy="40"
          r={R}
          className="ring-value"
          stroke={ringColor(value)}
          strokeDasharray={`${(value / 100) * C} ${C}`}
          transform="rotate(-90 40 40)"
        />
        <text x="40" y="41" textAnchor="middle" dominantBaseline="middle">
          {value}
        </text>
      </svg>
      <span>{label}</span>
    </div>
  );
}
