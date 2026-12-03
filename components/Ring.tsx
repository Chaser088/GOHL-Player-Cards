const R = 34;
const C = 2 * Math.PI * R;

export function ringColor(value: number): string {
  if (value >= 70) return "#8fd14f";
  if (value >= 50) return "#f0de3c";
  return "#e8798c";
}

// Everything is set as literal SVG attributes rather than CSS classes or
// variables: the downloaded image is rendered from a clone of the card, and
// stylesheet rules don't reliably carry over to SVG children there.
export default function Ring({ label, value }: { label: string; value: number }) {
  return (
    <div className="ring">
      <svg viewBox="0 0 80 80" width="76" height="76" role="img" aria-label={`${label}: ${value}`}>
        <circle cx="40" cy="40" r={R} fill="none" stroke="#2a3140" strokeWidth="7" />
        <circle
          cx="40"
          cy="40"
          r={R}
          fill="none"
          stroke={ringColor(value)}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * C} ${C}`}
          transform="rotate(-90 40 40)"
        />
        <text
          x="40"
          y="47"
          textAnchor="middle"
          fill="#e8ebf0"
          fontSize="20"
          fontWeight="700"
          fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"
        >
          {value}
        </text>
      </svg>
      <span>{label}</span>
    </div>
  );
}
