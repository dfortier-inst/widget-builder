import { Button } from '@instructure/ui-buttons'
import { color } from '../theme/tokens'

export function FooterNav({
  showBack,
  onBack,
  onNext,
  nextLabel,
}: {
  showBack: boolean
  onBack: () => void
  onNext: () => void
  nextLabel: string
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '28px',
        paddingTop: '20px',
        borderTop: `1px solid ${color.lineDivider}`,
      }}
    >
      <div>
        {showBack && (
          <Button color="primary" withBackground={false} onClick={onBack}>
            ← Back
          </Button>
        )}
      </div>
      <Button color="primary" onClick={onNext}>
        {nextLabel}
      </Button>
    </div>
  )
}
