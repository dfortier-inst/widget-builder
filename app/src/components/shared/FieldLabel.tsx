import type { ReactNode } from 'react'
import { color } from '../../theme/tokens'

export function FieldLabel({
  htmlFor,
  required,
  tooltip,
  suffix,
  children,
}: {
  htmlFor?: string
  required?: boolean
  tooltip?: ReactNode
  suffix?: ReactNode
  children: ReactNode
}) {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        fontWeight: 700,
        color: color.textTitle,
        marginBottom: '6px',
      }}
    >
      {children}
      {required && <span style={{ color: color.danger }}>*</span>}
      {suffix}
      {tooltip}
    </label>
  )
}
