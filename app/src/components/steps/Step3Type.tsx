import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { TextArea } from '@instructure/ui-text-area'
import { FieldLabel } from '../shared/FieldLabel'
import { InfoBanner } from '../shared/InfoBanner'
import { color } from '../../theme/tokens'
import { maxSupported, purposeOptions, rangeLabel } from '../../data/options'
import { ChartGlyph } from '../shared/ChartGlyph'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'

export function Step3Type({ wb }: { wb: WidgetBuilder }) {
  const { state: s, selList, n, rec } = wb

  const typeNoData = n === 0
  const typeOverflow = n > maxSupported
  const typeShowPurpose = n > 0 && !typeOverflow
  const typeSubtext = typeNoData
    ? 'A visualization recommendation depends on the data you pick — add metrics on the Data step first.'
    : typeOverflow
      ? 'That’s more metrics than any supported chart can display.'
      : `Based on the ${n} metric${n === 1 ? '' : 's'} you selected and the purpose below, we’ll suggest a chart.`
  const typeOverflowMsg = `Too many data elements selected (${n}) to build a supported chart. The most flexible type (stacked bar) supports up to ${maxSupported} metrics — remove some on the Data step to see a recommendation.`

  const showRecommendation = !!s.vizPurpose
  const noRecMsg =
    s.vizPurpose === 'correlation'
      ? 'None of the chart types in this catalog represent correlation well — that typically calls for a scatter plot, which isn’t part of this set yet. Flag this widget for design’s judgment.'
      : `No chart type here fits ${n} metrics for this purpose. Try adjusting your metric selection on the Data step, or flag this for design’s judgment.`

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        How will it look?
      </Heading>
      <Text size="content" color="secondary" as="p">
        {typeSubtext}
      </Text>

      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {typeNoData && (
          <InfoBanner variant="warning" role="alert">
            No metrics selected yet. Go back to Step 2 and choose the data this widget should show — the recommendation
            depends on it.
          </InfoBanner>
        )}

        {typeOverflow && (
          <InfoBanner variant="danger" role="alert">
            {typeOverflowMsg}
          </InfoBanner>
        )}

        {typeShowPurpose && (
          <div>
            <div style={{ marginBottom: '20px' }}>
              <FieldLabel>Your selected metrics</FieldLabel>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selList.map((m) => (
                  <span
                    key={m.key}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 12px',
                      background: color.pageBg,
                      border: `1px solid ${color.lineStroke}`,
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: color.textTitle,
                    }}
                  >
                    {m.name}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <TextArea
                label={
                  <div>
                    <FieldLabel>
                      Describe what you want to show{' '}
                      <Text color="secondary" weight="normal">
                        (optional)
                      </Text>
                    </FieldLabel>
                    <Text size="x-small" color="secondary" as="p">
                      In your own words — e.g. "Compare Total Participations to Avg Participation Rate across terms."
                      This travels with the widget for design and engineering.
                    </Text>
                  </div>
                }
                value={s.vizDescription}
                onChange={(e) => wb.setVizDescription(e.target.value)}
                placeholder='e.g. Compare Total Participations to Avg Participation Rate across terms.'
                height="5rem"
              />
            </div>

            <FieldLabel>What's this widget's visualization purpose?</FieldLabel>
            <Text size="x-small" color="secondary" as="p">
              Pick the job this chart needs to do — we'll suggest a chart type from it.
            </Text>
            <div
              role="radiogroup"
              aria-label="Visualization purpose"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }}
            >
              {purposeOptions.map((pu) => {
                const selected = s.vizPurpose === pu.id
                return (
                  <button
                    key={pu.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => wb.selectPurpose(pu.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      alignItems: 'flex-start',
                      padding: '14px 16px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      border: selected ? `2px solid ${color.attention}` : `1px solid ${color.lineStroke}`,
                      background: selected ? color.infoBg : '#fff',
                    }}
                  >
                    <span style={{ fontSize: '14px', fontWeight: 700, color: color.textTitle }}>{pu.name}</span>
                    <span style={{ fontSize: '12px', color: color.textDatapoint, lineHeight: 1.4 }}>{pu.desc}</span>
                  </button>
                )
              })}
            </div>

            {s.typeError && (
              <div style={{ marginTop: '16px' }}>
                <InfoBanner variant="warning" role="alert">
                  Select a visualization purpose to continue.
                </InfoBanner>
              </div>
            )}

            {showRecommendation && (
              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: `1px solid ${color.lineDivider}` }}>
                <FieldLabel>Recommended visualization</FieldLabel>

                {rec ? (
                  <div
                    style={{
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'flex-start',
                      padding: '16px 18px',
                      border: `1px solid ${color.aiBorder}`,
                      borderRadius: '12px',
                      background: color.aiBg,
                    }}
                  >
                    <ChartGlyph type={rec.icon} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 700, color: color.textTitle }}>{rec.name}</span>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '1px 8px',
                            borderRadius: '999px',
                            background: color.aiIcon,
                            color: '#fff',
                          }}
                        >
                          {rangeLabel(rec)}
                        </span>
                      </div>
                      <p style={{ margin: '0 0 8px', fontSize: '13px', color: color.textBody, lineHeight: 1.4 }}>{rec.desc}</p>
                      <p style={{ margin: 0, fontSize: '11px', color: color.aiIcon, fontStyle: 'italic' }}>
                        This is a system suggestion based on your data — the final visualization is a design decision.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      padding: '14px 16px',
                      border: `1px solid ${color.lineStroke}`,
                      borderRadius: '8px',
                      background: '#F7F9FA',
                    }}
                  >
                    <span style={{ color: color.textDatapoint, fontWeight: 900, fontSize: '13px', lineHeight: 1.4 }}>i</span>
                    <p style={{ margin: 0, fontSize: '13px', color: color.textBody, lineHeight: 1.5 }}>{noRecMsg}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
