import type { ChartOption, PurposeOption } from './types'

export const categoryOptions = ['Institution Health', 'Course Health', 'Student Success', 'Compliance']

export const roleOptions = [
  'Institution admin',
  'Sub-account admin',
  'Dean',
  'Advisor',
  'Instructional Designer',
  'Instructor',
]

export const actionOptions: Array<[string, 'Phase 1' | 'Phase 2']> = [
  ['Send message', 'Phase 1'],
  ['Export CSV', 'Phase 1'],
  ['Copy shareable link', 'Phase 1'],
  ['Open in Canvas dashboard', 'Phase 1'],
  ['Share snapshot', 'Phase 2'],
  ['Assign follow-up', 'Phase 2'],
]

export const filterOptions = ['Term', 'Course', 'Sub-account', 'Role', 'Date range', 'Enrollment status']

/** Candidate table columns, grouped by the data category a selected metric belongs to. */
export const fieldsByCategory: Record<string, string[]> = {
  'Student data': ['Student name', 'Student ID', 'Email', 'Course', 'Term', 'Date'],
  'Course data': ['Course name', 'Course ID', 'Section', 'Term', 'Instructor name'],
  'Instructor data': ['Instructor name', 'Instructor ID', 'Course', 'Term'],
  'User actions': ['User name', 'User ID', 'Role', 'Timestamp', 'Device/IP'],
  'LTI launches': ['Tool name', 'Course', 'User name', 'Timestamp'],
  'Standards mastery': ['Student name', 'Standard', 'Assessment name', 'Date'],
  'Credentials & records': ['Student name', 'Student ID', 'Credential type', 'Date issued'],
}

export const MAX_COMFORTABLE_COLUMNS = 6
export const MAX_METRICS = 12

/** Flat catalog of chart options the Type step recommends from, keyed by how many metrics they need. */
export const chartOptions: ChartOption[] = [
  { id: 'kpi', viz: 'kpi', sub: '', name: 'KPI card', desc: 'One or more bold numbers with labels.', min: 1, max: 4, icon: 'kpi' },
  { id: 'bar-vertical', viz: 'bar', sub: 'vertical', name: 'Vertical bar (column)', desc: 'Upright bars, quantitative axis vertical — time-series or ordinal data.', min: 1, max: 1, icon: 'bar' },
  { id: 'bar-horizontal', viz: 'bar', sub: 'horizontal', name: 'Horizontal bar', desc: 'Bars extend sideways — good for long category labels.', min: 1, max: 1, icon: 'bar' },
  { id: 'bar-diverging', viz: 'bar', sub: 'diverging', name: 'Diverging bar', desc: 'Extends from a center baseline — positive and negative values.', min: 1, max: 1, icon: 'bar' },
  { id: 'line-simple', viz: 'line', sub: 'simple', name: 'Simple line', desc: 'One measure tracked over time.', min: 1, max: 1, icon: 'line' },
  { id: 'donut', viz: 'donut', sub: '', name: 'Donut chart', desc: 'Splits one measure into up to 10 proportional slices.', min: 1, max: 1, icon: 'donut' },
  { id: 'bar-grouped', viz: 'bar', sub: 'grouped', name: 'Grouped bar', desc: 'Bars side-by-side per group — compare subcategories at once.', min: 2, max: 6, icon: 'bar' },
  { id: 'line-multiple', viz: 'line', sub: 'multiple', name: 'Multiple line', desc: 'Two or more lines compared over the same period.', min: 2, max: 6, icon: 'line' },
  { id: 'bar-stacked', viz: 'bar', sub: 'stacked', name: 'Stacked bar', desc: 'Segments stacked to show a whole and its parts.', min: 2, max: 8, icon: 'bar' },
  { id: 'bar-stacked100', viz: 'bar', sub: 'stacked100', name: '100% stacked bar', desc: 'Segments scaled so every bar totals 100%.', min: 2, max: 8, icon: 'bar' },
]

export const maxSupported = Math.max(...chartOptions.map((o) => o.max))

export const purposeOptions: PurposeOption[] = [
  { id: 'comparison', name: 'Comparison', desc: 'Compare values across categories or groups.' },
  { id: 'correlation', name: 'Correlation', desc: 'Show the relationship between two variables.' },
  { id: 'distribution', name: 'Distribution', desc: 'Show how values are spread across a range or group.' },
  { id: 'partToWhole', name: 'Part to whole', desc: 'Show how parts contribute to a total.' },
  { id: 'trend', name: 'Trend over time', desc: 'Show how a value changes across terms or dates.' },
]

/** Priority order per purpose -- first eligible chart (by metric count) wins the recommendation. */
export const purposeFamilies: Record<string, string[]> = {
  comparison: ['bar-vertical', 'bar-grouped', 'bar-stacked', 'bar-stacked100', 'bar-horizontal', 'bar-diverging'],
  correlation: [], // no chart in this catalog fits correlation well (would need a scatter plot)
  distribution: ['donut', 'bar-stacked100', 'bar-stacked'],
  partToWhole: ['donut', 'bar-stacked100'],
  trend: ['line-simple', 'line-multiple'],
}

export function recommend(purpose: string, n: number): ChartOption | null {
  const order = purposeFamilies[purpose] || []
  for (const id of order) {
    const opt = chartOptions.find((o) => o.id === id)
    if (opt && n >= opt.min && n <= opt.max) return opt
  }
  return null
}

export function rangeLabel(o: ChartOption): string {
  return o.min === o.max ? `${o.min} metric` : `${o.min}–${o.max} metrics`
}
