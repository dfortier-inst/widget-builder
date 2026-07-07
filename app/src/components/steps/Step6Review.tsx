import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { Button } from '@instructure/ui-buttons'
import { InfoBanner } from '../shared/InfoBanner'
import { color } from '../../theme/tokens'
import { actionOptions, filterOptions, purposeOptions, roleOptions } from '../../data/options'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'

interface ReviewRow {
  k: string
  v: string
}
interface ReviewCard {
  title: string
  onEdit: () => void
  rows: ReviewRow[]
}

function buildReviewCards(wb: WidgetBuilder): ReviewCard[] {
  const { state: s, src, selList, rec, candidates } = wb
  const rolesSel = roleOptions.filter((r) => s.roles[r])
  const filtersSel = filterOptions.filter((f) => s.filters[f])
  const purposeName = purposeOptions.find((p) => p.id === s.vizPurpose)?.name
  const selectedColCount = candidates.filter((c) => s.tableColumns[c.id]).length
  const monText = selList.length ? selList.map((m) => `${m.name}: ${s.monitoring[m.key] || 'None'}`).join('\n') : '—'
  const metricsText = selList.length ? selList.map((m) => `• ${m.name} (${m.unit}) — ${m.sub}`).join('\n') : '—'
  const actionsSel = actionOptions.filter((a) => s.actions[a[0]]).map((a) => `${a[0]} (${a[1]})`)

  return [
    {
      title: 'Identity',
      onEdit: () => wb.goto(1),
      rows: [
        { k: 'Widget name', v: s.widgetName || '—' },
        { k: 'Goal', v: s.widgetDescription || '—' },
        { k: 'Category', v: s.category || '—' },
        { k: 'Target roles', v: rolesSel.length ? rolesSel.join(', ') : '—' },
      ],
    },
    {
      title: 'Data',
      onEdit: () => wb.goto(2),
      rows: [
        { k: 'Data source', v: src ? src.name : '—' },
        { k: 'Refresh rate', v: `${s.refreshRate} (preferred)` },
        { k: 'Categories', v: s.addedPairs.length ? s.addedPairs.map((p) => `${p.category} · ${p.sub}`).join('\n') : '—' },
        { k: 'Metrics', v: metricsText },
        { k: 'Display as', v: { chart: 'Chart', table: 'Table', both: 'Chart + Table' }[s.displayMode] },
        {
          k: 'Table columns',
          v:
            s.displayMode !== 'chart' && selectedColCount
              ? candidates.filter((c) => s.tableColumns[c.id]).map((c) => c.label).join(', ')
              : s.displayMode !== 'chart'
                ? '— none selected'
                : '—',
        },
        { k: 'Filters', v: filtersSel.length ? filtersSel.join(', ') : '—' },
      ],
    },
    {
      title: 'Visualization',
      onEdit: () => wb.goto(3),
      rows: [
        { k: 'What to show', v: s.vizDescription || '—' },
        { k: 'Purpose', v: purposeName || '—' },
        { k: 'Recommended', v: rec ? `${rec.name} (system suggestion; design decides final)` : s.vizPurpose ? 'No fit in current catalog — flag for design' : '—' },
      ],
    },
    {
      title: 'Monitoring',
      onEdit: () => wb.goto(4),
      rows: [
        { k: 'Per metric', v: monText },
        { k: 'Alert behavior', v: s.alertBehavior },
      ],
    },
    {
      title: 'Actions & AI',
      onEdit: () => wb.goto(5),
      rows: [
        { k: 'Take actions', v: actionsSel.length ? actionsSel.join('\n') : '—' },
        { k: 'AI insight', v: s.aiInsight },
        { k: 'AI description', v: s.aiDescription || '—' },
      ],
    },
  ]
}

export function Step6Review({ wb }: { wb: WidgetBuilder }) {
  const cards = buildReviewCards(wb)

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        Review your widget.
      </Heading>
      <Text size="content" color="secondary" as="p">
        Check everything below before you create this widget.
      </Text>

      {wb.state.created && (
        <div style={{ marginTop: '16px', marginBottom: '16px' }}>
          <InfoBanner variant="success" role="status">
            Widget definition created. Use Download JSON or Copy Markdown to hand it off.
          </InfoBanner>
        </div>
      )}

      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {cards.map((card) => (
          <div key={card.title} style={{ border: `1px solid ${color.lineDivider}`, borderRadius: '8px', padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: color.textTitle }}>{card.title}</span>
              <Button color="primary" withBackground={false} size="small" onClick={card.onEdit}>
                Edit
              </Button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {card.rows.map((r) => (
                <div key={r.k} style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
                  <span style={{ flex: '0 0 150px', color: color.textDatapoint }}>{r.k}</span>
                  <span style={{ flex: 1, color: color.textBody, whiteSpace: 'pre-line' }}>{r.v}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
