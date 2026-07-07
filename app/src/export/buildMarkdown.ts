import type { WidgetDefinition } from './buildDefinition'

export function buildMarkdown(d: WidgetDefinition): string {
  const L: string[] = []
  L.push(`# ${d.name || 'Untitled widget'}`)
  L.push('')
  if (d.description) {
    L.push(`_${d.description}_`)
    L.push('')
  }
  L.push(`- **Category:** ${d.category || '—'}`)
  L.push(`- **Target roles:** ${d.targetRoles.length ? d.targetRoles.join(', ') : '—'}`)
  L.push(`- **Data source:** ${d.dataSource || '—'}  ·  **Preferred refresh:** ${d.refreshRate.preferred} _(${d.refreshRate.note})_`)
  L.push(`- **Visualization purpose:** ${d.visualizationPurpose || '—'}`)
  L.push(`- **Recommended visualization:** ${d.recommendedVisualization || '—'} _(${d.visualizationNote})_`)
  if (d.visualizationDescription) L.push(`- **What to show:** ${d.visualizationDescription}`)
  L.push(`- **Display as:** ${d.displayAs}`)
  if (d.tableColumns.length) L.push(`- **Table columns:** ${d.tableColumns.join(', ')}`)
  L.push(`- **Filters:** ${d.filters.length ? d.filters.join(', ') : '—'}`)
  L.push('')
  L.push('## Metrics')
  if (d.metrics.length) d.metrics.forEach((m) => L.push(`- ${m.name} (${m.unit}) — ${m.category} / ${m.subCategory}`))
  else L.push('- none selected')
  L.push('')
  L.push('## Monitoring')
  if (d.monitoring.length) d.monitoring.forEach((m) => L.push(`- ${m.metric}: ${m.mode}`))
  else L.push('- none')
  L.push(`- **Alert behavior:** ${d.alertBehavior}`)
  L.push('')
  L.push('## Take action')
  L.push(d.takeActions.length ? d.takeActions.map((a) => `- ${a}`).join('\n') : '- none')
  L.push('')
  L.push('## AI insight')
  L.push(`- **Status:** ${d.aiInsight}`)
  if (d.aiDescription) L.push(`- **Description:** ${d.aiDescription}`)
  return L.join('\n')
}
