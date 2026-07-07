import type { ReactNode } from 'react'
import { color } from '../../theme/tokens'

type Variant = 'info' | 'warning' | 'danger' | 'success' | 'ai'

const variants: Record<Variant, { bg: string; border: string; fg: string; glyph: string }> = {
  info: { bg: color.infoBg, border: color.attention, fg: color.attention, glyph: 'i' },
  ai: { bg: color.aiBg, border: color.aiBorder, fg: color.aiIcon, glyph: 'i' },
  warning: { bg: color.warningBg, border: color.warningText, fg: color.warningText, glyph: '!' },
  danger: { bg: '#FCE4E5', border: color.danger, fg: color.danger, glyph: '!' },
  success: { bg: color.successBg, border: color.successText, fg: color.successText, glyph: '✓' },
}

export function InfoBanner({
  variant,
  children,
  role,
}: {
  variant: Variant
  children: ReactNode
  role?: 'alert' | 'status'
}) {
  const v = variants[variant]
  return (
    <div
      role={role}
      style={{
        display: 'flex',
        gap: '10px',
        padding: '12px 14px',
        background: v.bg,
        border: `1px solid ${v.border}`,
        borderRadius: '8px',
      }}
    >
      <span style={{ color: v.fg, fontWeight: 900, fontSize: '13px', lineHeight: 1.4, flexShrink: 0 }}>{v.glyph}</span>
      <div style={{ fontSize: '13px', color: color.textBody, lineHeight: 1.5 }}>{children}</div>
    </div>
  )
}
