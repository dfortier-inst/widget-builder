import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { Checkbox } from '@instructure/ui-checkbox'
import { SimpleSelect } from '@instructure/ui-simple-select'
import { TextArea } from '@instructure/ui-text-area'
import { Pill } from '@instructure/ui-pill'
import { FieldLabel } from '../shared/FieldLabel'
import { actionOptions } from '../../data/options'
import type { AiInsightStatus } from '../../data/types'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'

const aiOptions: AiInsightStatus[] = ['No AI insight', 'Available now (Phase 1)', 'Planned (Phase 2)']

export function Step5Actions({ wb }: { wb: WidgetBuilder }) {
  const { state: s } = wb

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        What can users do?
      </Heading>
      <Text size="content" color="secondary" as="p">
        Choose which Take Action options apply, and whether this widget surfaces an AI insight.
      </Text>

      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <FieldLabel>Take action options</FieldLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {actionOptions.map(([label, phase]) => (
            <div key={label} style={{ border: '1px solid #ECEEF0', borderRadius: '8px', padding: '4px 12px' }}>
              <Checkbox
                label={
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    {label}
                    <Pill color={phase === 'Phase 1' ? 'success' : 'warning'}>{phase}</Pill>
                  </span>
                }
                checked={!!s.actions[label]}
                onChange={() => wb.toggleAction(label)}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <SimpleSelect
          renderLabel="AI insight availability"
          value={s.aiInsight}
          onChange={(_e, data) => wb.setAiInsight(String(data.value ?? '') as AiInsightStatus)}
        >
          {aiOptions.map((o) => (
            <SimpleSelect.Option key={o} id={o} value={o}>
              {o}
            </SimpleSelect.Option>
          ))}
        </SimpleSelect>
      </div>

      <div>
        <TextArea
          label={
            <FieldLabel>
              AI description{' '}
              <Text color="secondary" weight="normal">
                (optional)
              </Text>
            </FieldLabel>
          }
          value={s.aiDescription}
          onChange={(e) => wb.setAiDescription(e.target.value)}
          placeholder="What pattern or anomaly should the AI insight detect?"
          height="6rem"
        />
      </div>
    </div>
  )
}
