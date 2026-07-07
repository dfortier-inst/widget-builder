import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { RadioInput, RadioInputGroup } from '@instructure/ui-radio-input'
import { FieldLabel } from '../shared/FieldLabel'
import { InfoBanner } from '../shared/InfoBanner'
import { color } from '../../theme/tokens'
import type { MonitoringMode } from '../../data/types'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'

const monitorOptions: MonitoringMode[] = ['None', 'Goal', 'Alert', 'Both']

export function Step4Monitoring({ wb }: { wb: WidgetBuilder }) {
  const { state: s, selList } = wb

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        Set up monitoring.
      </Heading>
      <Text size="content" color="secondary" as="p">
        Decide which metrics users can turn into goals or alert thresholds.
      </Text>

      <div style={{ marginTop: '16px' }}>
        {selList.length === 0 ? (
          <InfoBanner variant="warning" role="alert">
            No metrics selected yet. Go back to Step 2 and add at least one metric before setting up monitoring.
          </InfoBanner>
        ) : (
          <div>
            <div style={{ border: `1px solid ${color.lineDivider}`, borderRadius: '8px', overflow: 'hidden' }}>
              {selList.map((m, i) => (
                <div
                  key={m.key}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 16px',
                    background: '#fff',
                    borderTop: i === 0 ? 'none' : `1px solid ${color.lineDivider}`,
                  }}
                >
                  <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: color.textTitle }}>{m.name}</div>
                    <div style={{ fontSize: '11px', color: color.textDatapoint }}>
                      {m.cat} · {m.sub}
                    </div>
                  </div>
                  <RadioInputGroup
                    name={`mon-${m.key}`}
                    description={<span style={{ display: 'none' }}>{m.name} monitoring</span>}
                    layout="columns"
                    value={s.monitoring[m.key] || 'None'}
                    onChange={(_e, value) => wb.setMonitoring(m.key, value as MonitoringMode)}
                  >
                    {monitorOptions.map((opt) => (
                      <RadioInput key={opt} value={opt} label={opt} />
                    ))}
                  </RadioInputGroup>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '24px' }}>
              <FieldLabel>Alert behavior when triggered</FieldLabel>
              <RadioInputGroup
                name="alertBehavior"
                description={<span style={{ display: 'none' }}>Alert behavior when triggered</span>}
                layout="columns"
                value={s.alertBehavior}
                onChange={(_e, value) => wb.setAlertBehavior(value as typeof s.alertBehavior)}
              >
                {(['Pill on card', 'Email', 'Both'] as const).map((opt) => (
                  <RadioInput key={opt} value={opt} label={opt} />
                ))}
              </RadioInputGroup>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
