export type ChartGlyphType = 'kpi' | 'bar' | 'line' | 'donut'

export function ChartGlyph({ type }: { type: ChartGlyphType }) {
  const common = { width: 26, height: 26, viewBox: '0 0 26 26', fill: 'none' } as const
  switch (type) {
    case 'kpi':
      return (
        <svg {...common} style={{ flexShrink: 0 }} aria-hidden="true">
          <rect x="2" y="4" width="22" height="8" rx="2" fill="#2B7ABC" />
          <rect x="2" y="15" width="13" height="7" rx="2" fill="#9FC4E4" />
        </svg>
      )
    case 'bar':
      return (
        <svg {...common} style={{ flexShrink: 0 }} aria-hidden="true">
          <rect x="3" y="13" width="5" height="10" rx="1" fill="#2B7ABC" />
          <rect x="10.5" y="7" width="5" height="16" rx="1" fill="#2B7ABC" />
          <rect x="18" y="10" width="5" height="13" rx="1" fill="#2B7ABC" />
        </svg>
      )
    case 'line':
      return (
        <svg {...common} style={{ flexShrink: 0 }} aria-hidden="true">
          <polyline
            points="3,18 9,11 14,15 23,5"
            stroke="#2B7ABC"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'donut':
      return (
        <svg {...common} style={{ flexShrink: 0 }} aria-hidden="true">
          <circle cx="13" cy="13" r="8" stroke="#DCE6EF" strokeWidth="4.5" fill="none" />
          <circle
            cx="13"
            cy="13"
            r="8"
            stroke="#2B7ABC"
            strokeWidth="4.5"
            fill="none"
            strokeDasharray="34 60"
            strokeLinecap="round"
            transform="rotate(-90 13 13)"
          />
        </svg>
      )
  }
}
