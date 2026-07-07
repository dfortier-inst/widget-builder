import { Tooltip } from '@instructure/ui-tooltip'
import { color } from '../../theme/tokens'

/**
 * The brief is explicit that tooltip copy must render verbatim, on hover, and
 * dismiss on mouse-out -- which is exactly InstUI's default Tooltip behavior,
 * so this is a thin, reusable wrapper rather than a bespoke hover popup.
 */
export function HelpTooltip({ text }: { text: string }) {
  return (
    <Tooltip renderTip={text} on={['hover', 'focus']}>
      <span
        tabIndex={0}
        role="button"
        aria-label={text}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: '#ECEEF0',
          color: color.textDatapoint,
          fontSize: '11px',
          fontWeight: 700,
          cursor: 'help',
        }}
      >
        ?
      </span>
    </Tooltip>
  )
}
