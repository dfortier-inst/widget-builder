import { filterOptions, purposeOptions, recommend, roleOptions } from '../data/options'
import type { WidgetBuilder } from './useWidgetBuilder'

export interface PreviewRow {
  k: string
  v: string
}

const displayModeLabel = { chart: 'Chart', table: 'Table', both: 'Chart + Table' } as const

export function buildPreviewRows(wb: WidgetBuilder): PreviewRow[] {
  const { state: s, src, avail, selList, n, candidates } = wb
  const rows: PreviewRow[] = []
  const rolesSel = roleOptions.filter((r) => s.roles[r])
  const purposeName = purposeOptions.find((p) => p.id === s.vizPurpose)?.name
  const rec = s.vizPurpose ? recommend(s.vizPurpose, n) : null
  const filtersSel = filterOptions.filter((f) => s.filters[f])
  const selectedColCount = candidates.filter((c) => s.tableColumns[c.id]).length

  if (s.widgetName) rows.push({ k: 'Widget name', v: s.widgetName })
  if (s.widgetDescription) rows.push({ k: 'Goal', v: s.widgetDescription })
  if (s.category) rows.push({ k: 'Category', v: s.category })
  if (rolesSel.length) rows.push({ k: 'Target roles', v: rolesSel.join(', ') })
  if (src) rows.push({ k: 'Data source', v: `${src.name}\nRefresh: ${s.refreshRate} (preferred)` })
  if (selList.length) rows.push({ k: 'Metrics selected', v: String(selList.length) })
  if (avail.length > 0) {
    rows.push({
      k: 'Display as',
      v: displayModeLabel[s.displayMode] + (s.displayMode !== 'chart' && selectedColCount ? `\n${selectedColCount} table column(s)` : ''),
    })
  }
  if (s.vizDescription) rows.push({ k: 'What to show', v: s.vizDescription })
  if (purposeName) rows.push({ k: 'Visualization purpose', v: purposeName + (rec ? `\nSuggested: ${rec.name}` : '') })
  if (filtersSel.length) rows.push({ k: 'Filters', v: filtersSel.join(', ') })

  return rows
}
