import type { ReactNode } from 'react'
import { View } from '@instructure/ui-view'
import { color, radius } from '../theme/tokens'

export function Card({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <View
      as="div"
      background="primary"
      borderWidth="small"
      borderColor={color.lineStroke}
      borderRadius={radius.card}
      padding="paddingCardLarge"
      shadow="resting"
      style={{ boxSizing: 'border-box', ...style }}
    >
      {children}
    </View>
  )
}
