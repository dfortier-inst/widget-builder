import { color } from '../theme/tokens'
import { stepTitles } from '../state/useWidgetBuilder'

type BadgeState = 'default' | 'active' | 'complete'

function badgeStyles(state: BadgeState) {
  if (state === 'active') {
    return {
      wrap: { background: color.infoBg, border: `1px solid ${color.attention}` },
      circle: { background: color.attention, color: '#fff' },
      title: color.textTitle,
    }
  }
  if (state === 'complete') {
    return {
      wrap: { background: color.cardBg, border: `1px solid ${color.lineStroke}` },
      circle: { background: '#015E2A', color: '#fff' },
      title: color.textTitle,
    }
  }
  return {
    wrap: { background: color.cardBg, border: `1px solid ${color.lineStroke}` },
    circle: { background: '#ECEEF0', color: color.textDatapoint },
    title: color.textDatapoint,
  }
}

export function ProgressTrack({ step, onGoto }: { step: number; onGoto: (n: number) => void }) {
  return (
    <div
      style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}
      role="tablist"
      aria-label="Widget creation steps"
    >
      {stepTitles.map((title, i) => {
        const num = i + 1
        const state: BadgeState = num === step ? 'active' : num < step ? 'complete' : 'default'
        const s = badgeStyles(state)
        return (
          <button
            key={title}
            type="button"
            role="tab"
            aria-selected={num === step}
            aria-current={num === step ? 'step' : undefined}
            onClick={() => onGoto(num)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              flex: '1 1 120px',
              minWidth: '120px',
              padding: '10px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              textAlign: 'left',
              fontFamily: 'inherit',
              ...s.wrap,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                fontSize: '11px',
                fontWeight: 700,
                flexShrink: 0,
                ...s.circle,
              }}
            >
              {state === 'complete' ? '✓' : num}
            </span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: s.title }}>{title}</span>
          </button>
        )
      })}
    </div>
  )
}
