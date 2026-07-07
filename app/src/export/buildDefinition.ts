import { actionOptions, filterOptions, recommend, roleOptions } from '../data/options'
import { purposeOptions } from '../data/options'
import { columnCandidates, curSource, selectedList } from '../state/selectors'
import type { WizardState } from '../state/types'

export interface WidgetDefinition {
  name: string | null
  description: string | null
  category: string | null
  targetRoles: string[]
  visualizationPurpose: string | null
  recommendedVisualization: string | null
  visualizationNote: string
  visualizationDescription: string | null
  dataSource: string | null
  refreshRate: { preferred: string; note: string }
  dataCategories: Array<{ category: string; subCategory: string }>
  metrics: Array<{ name: string; unit: string; category: string; subCategory: string }>
  displayAs: WizardState['displayMode']
  tableColumns: string[]
  filters: string[]
  monitoring: Array<{ metric: string; mode: string }>
  alertBehavior: string
  takeActions: string[]
  aiInsight: string
  aiDescription: string | null
}

export function buildDefinition(state: WizardState): WidgetDefinition {
  const src = curSource(state)
  const selList = selectedList(state)
  const n = selList.length
  const rec = state.vizPurpose ? recommend(state.vizPurpose, n) : null
  const purposeName = purposeOptions.find((p) => p.id === state.vizPurpose)?.name || null
  const isTableVisible = state.displayMode === 'table' || state.displayMode === 'both'

  return {
    name: state.widgetName || null,
    description: state.widgetDescription || null,
    category: state.category || null,
    targetRoles: roleOptions.filter((r) => state.roles[r]),
    visualizationPurpose: purposeName,
    recommendedVisualization: rec ? rec.name : null,
    visualizationNote: 'The recommended visualization is a system suggestion — final visualization is a design decision.',
    visualizationDescription: state.vizDescription || null,
    dataSource: src ? src.name : null,
    refreshRate: { preferred: state.refreshRate, note: 'ideal state, not a technical requirement' },
    dataCategories: state.addedPairs.map((p) => ({ category: p.category, subCategory: p.sub })),
    metrics: selList.map((m) => ({ name: m.name, unit: m.unit, category: m.cat, subCategory: m.sub })),
    displayAs: state.displayMode,
    tableColumns: isTableVisible
      ? columnCandidates(state).filter((c) => state.tableColumns[c.id]).map((c) => c.label)
      : [],
    filters: filterOptions.filter((f) => state.filters[f]),
    monitoring: selList.map((m) => ({ metric: m.name, mode: state.monitoring[m.key] || 'None' })),
    alertBehavior: state.alertBehavior,
    takeActions: actionOptions.filter((a) => state.actions[a[0]]).map((a) => `${a[0]} (${a[1]})`),
    aiInsight: state.aiInsight,
    aiDescription: state.aiDescription || null,
  }
}
