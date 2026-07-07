import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { SimpleSelect } from '@instructure/ui-simple-select'
import { TextInput } from '@instructure/ui-text-input'
import { Checkbox } from '@instructure/ui-checkbox'
import { Button } from '@instructure/ui-buttons'
import { FieldLabel } from '../shared/FieldLabel'
import { HelpTooltip } from '../shared/HelpTooltip'
import { InfoBanner } from '../shared/InfoBanner'
import { color } from '../../theme/tokens'
import { sources } from '../../data/sources'
import { MAX_COMFORTABLE_COLUMNS, MAX_METRICS, filterOptions } from '../../data/options'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'

const displayModeLabels = { chart: 'Chart', table: 'Table', both: 'Both' } as const

export function Step2Data({ wb }: { wb: WidgetBuilder }) {
  const { state: s, src, avail, selList, candidates } = wb
  const n = selList.length

  const catNames = src ? src.categories.map((c) => c.name) : []
  const subNames = src && s.catDraft ? src.categories.find((c) => c.name === s.catDraft)?.subs.map((x) => x.name) ?? [] : []
  const q = s.metricSearch.trim().toLowerCase()
  const filteredMetrics = q
    ? avail.filter((m) => m.name.toLowerCase().includes(q) || m.sub.toLowerCase().includes(q) || m.cat.toLowerCase().includes(q))
    : avail
  const atSanityCap = n >= MAX_METRICS
  const showColumnPicker = s.displayMode === 'table' || s.displayMode === 'both'
  const selectedColumnCount = candidates.filter((c) => s.tableColumns[c.id]).length
  const tooManyColumns = selectedColumnCount > MAX_COMFORTABLE_COLUMNS

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        What data powers this?
      </Heading>
      <Text size="content" color="secondary" as="p">
        Pick a data source, then build up the categories and metrics this widget needs. Chart type comes next, based on
        what you pick here.
      </Text>

      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <SimpleSelect
          renderLabel="Data source"
          value={s.dataSource}
          onChange={(_e, data) => wb.setDataSource(String(data.value ?? ''))}
        >
          <SimpleSelect.Option id="__placeholder__" value="">
            Select a data source
          </SimpleSelect.Option>
          {sources.map((src2) => (
            <SimpleSelect.Option key={src2.id} id={src2.id} value={src2.id}>
              {src2.name}
            </SimpleSelect.Option>
          ))}
        </SimpleSelect>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <FieldLabel tooltip={<HelpTooltip text="How often Canvas recalculates this widget's data. Faster refresh rates may not be available for every data source." />}>
          Refresh rate
        </FieldLabel>
        <SimpleSelect renderLabel="" value={s.refreshRate} onChange={(_e, data) => wb.setRefreshRate(String(data.value ?? ''))}>
          {['Hourly', 'Daily', 'Weekly', 'Real-time'].map((r) => (
            <SimpleSelect.Option key={r} id={r} value={r}>
              {r}
            </SimpleSelect.Option>
          ))}
        </SimpleSelect>
        <div style={{ marginTop: '8px' }}>
          <InfoBanner variant="info">
            This is a <strong>preferred, ideal-state</strong> refresh rate to inform engineering — not a technical
            requirement. Actual cadence depends on the data source.
          </InfoBanner>
        </div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <FieldLabel>Data categories</FieldLabel>
        {!s.dataSource && (
          <Text size="x-small" color="secondary" as="p">
            Select a data source above first — category and sub-category unlock once you have.
          </Text>
        )}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'flex-end', marginTop: '8px' }}>
          <div style={{ flex: '1 1 180px' }}>
            <SimpleSelect
              key={s.dataSource}
              renderLabel="Category"
              value={s.catDraft}
              onChange={(_e, data) => wb.setCatDraft(String(data.value ?? ''))}
              interaction={s.dataSource ? 'enabled' : 'disabled'}
            >
              <SimpleSelect.Option id="__placeholder__" value="">
                Category
              </SimpleSelect.Option>
              {catNames.map((c) => (
                <SimpleSelect.Option key={c} id={c} value={c}>
                  {c}
                </SimpleSelect.Option>
              ))}
            </SimpleSelect>
          </div>
          <div style={{ flex: '1 1 180px' }}>
            <SimpleSelect
              key={s.catDraft}
              renderLabel="Sub-category"
              value={s.subDraft}
              onChange={(_e, data) => wb.setSubDraft(String(data.value ?? ''))}
              interaction={s.catDraft ? 'enabled' : 'disabled'}
            >
              <SimpleSelect.Option id="__placeholder__" value="">
                Sub-category
              </SimpleSelect.Option>
              {subNames.map((sub) => (
                <SimpleSelect.Option key={sub} id={sub} value={sub}>
                  {sub}
                </SimpleSelect.Option>
              ))}
            </SimpleSelect>
          </div>
          <Button color="primary" interaction={s.catDraft && s.subDraft ? 'enabled' : 'disabled'} onClick={wb.addPair}>
            + Add
          </Button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          {s.addedPairs.map((p, i) => (
            <span
              key={`${p.category}::${p.sub}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 10px 6px 12px',
                background: color.infoBg,
                border: `1px solid ${color.attention}`,
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 700,
                color: color.textTitle,
              }}
            >
              {p.category} · {p.sub}
              <button
                type="button"
                onClick={() => wb.removePair(i)}
                aria-label={`Remove ${p.category} · ${p.sub}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '16px',
                  height: '16px',
                  border: 'none',
                  borderRadius: '50%',
                  background: color.attention,
                  color: '#fff',
                  fontSize: '11px',
                  lineHeight: 1,
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div>
        <FieldLabel
          suffix={
            <Text size="x-small" color="secondary" weight="normal">
              {' '}
              — {n} selected (max {MAX_METRICS})
            </Text>
          }
          tooltip={<HelpTooltip text="These are pulled from the categories you've added above. Select the ones this widget should surface." />}
        >
          Available metrics
        </FieldLabel>

        {avail.length > 0 ? (
          <div>
            <div style={{ marginBottom: '10px' }}>
              <InfoBanner variant="ai">
                <strong>Which chart fits my data?</strong> The number of metrics you select here determines which chart
                types are recommended next.
                <br />1 metric → KPI, bar, line, or donut. &nbsp; 2–6 metrics → grouped bar or multi-line. &nbsp; 2–8
                metrics → stacked bar. No chart type shown handles more than 8 at once.
              </InfoBanner>
            </div>
            <div style={{ marginBottom: '10px' }}>
              <TextInput
                renderLabel="Search metrics"
                value={s.metricSearch}
                onChange={(_e, v) => wb.setMetricSearch(v)}
                placeholder="Search metrics..."
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '340px', overflow: 'auto' }}>
              {filteredMetrics.map((m) => {
                const checked = !!s.selectedMetrics[m.key]
                const disabled = !checked && atSanityCap
                return (
                  <div
                    key={m.key}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      padding: '10px 12px',
                      border: '1px solid #ECEEF0',
                      borderRadius: '8px',
                      background: disabled ? '#F7F9FA' : '#fff',
                      opacity: disabled ? 0.55 : 1,
                    }}
                  >
                    <Checkbox
                      label={
                        <span style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: color.textTitle }}>{m.name}</span>
                          <span style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '11px', color: color.textDatapoint }}>{m.unit}</span>
                            <span
                              style={{
                                fontSize: '11px',
                                color: color.aiIcon,
                                background: color.aiBg,
                                padding: '1px 8px',
                                borderRadius: '999px',
                              }}
                            >
                              {m.sub}
                            </span>
                          </span>
                        </span>
                      }
                      checked={checked}
                      disabled={disabled}
                      onChange={() => wb.toggleMetric(m.key)}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          <p style={{ margin: 0, padding: '20px', textAlign: 'center', fontSize: '14px', color: color.textDatapoint, background: color.pageBg, borderRadius: '8px' }}>
            Add a data category above to see available metrics.
          </p>
        )}
      </div>

      {avail.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <FieldLabel>Display as</FieldLabel>
          <div style={{ display: 'inline-flex', padding: '4px', background: color.pageBg, borderRadius: '999px', gap: '4px' }}>
            {(['chart', 'table', 'both'] as const).map((mode) => {
              const selected = s.displayMode === mode
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => wb.setDisplayMode(mode)}
                  style={{
                    padding: '8px 20px',
                    fontSize: '13px',
                    fontWeight: 700,
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    background: selected ? color.textTitle : 'transparent',
                    color: selected ? '#fff' : color.textBody,
                  }}
                >
                  {displayModeLabels[mode]}
                </button>
              )
            })}
          </div>

          {showColumnPicker && (
            <div style={{ marginTop: '16px' }}>
              <FieldLabel
                suffix={
                  <Text size="x-small" color="secondary" weight="normal">
                    {' '}
                    — {selectedColumnCount} selected
                  </Text>
                }
              >
                Table columns
              </FieldLabel>
              <Text size="x-small" color="secondary" as="p">
                Choose which fields show as columns, based on the metrics you selected above.
              </Text>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '260px', overflow: 'auto', marginTop: '10px' }}>
                {candidates.map((c) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', border: '1px solid #ECEEF0', borderRadius: '8px' }}>
                    <Checkbox
                      label={
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '13px', fontWeight: 700, color: color.textTitle }}>{c.label}</span>
                          <span style={{ fontSize: '11px', color: color.aiIcon, background: color.aiBg, padding: '1px 8px', borderRadius: '999px' }}>
                            {c.cat}
                          </span>
                        </span>
                      }
                      checked={!!s.tableColumns[c.id]}
                      onChange={() => wb.toggleColumn(c.id)}
                    />
                  </div>
                ))}
              </div>

              {tooManyColumns && (
                <div style={{ marginTop: '12px' }}>
                  <InfoBanner variant="warning">
                    {selectedColumnCount} columns selected — tables wider than about {MAX_COMFORTABLE_COLUMNS} columns get
                    cramped on a standard desktop screen and may need horizontal scrolling or truncated labels. Consider
                    trimming to the essentials.
                  </InfoBanner>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '20px' }}>
        <FieldLabel>Available filters</FieldLabel>
        <Text size="x-small" color="secondary" as="p">
          Which filters can users apply inside the widget?
        </Text>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
          {filterOptions.map((f) => (
            <div key={f} style={{ border: '1px solid #ECEEF0', borderRadius: '8px', padding: '4px 12px' }}>
              <Checkbox label={f} checked={!!s.filters[f]} onChange={() => wb.toggleFilter(f)} />
            </div>
          ))}
        </div>
      </div>

      {s.dataError && (
        <div style={{ marginTop: '16px' }}>
          <InfoBanner variant="warning" role="alert">
            {s.dataError}
          </InfoBanner>
        </div>
      )}
    </div>
  )
}
