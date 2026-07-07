import { sources } from '../data/sources'
import { fieldsByCategory } from '../data/options'
import type { AvailableMetric } from '../data/types'
import type { WizardState } from './types'

export function curSource(state: WizardState) {
  return sources.find((s) => s.id === state.dataSource) || null
}

/** Flattens the added category/sub-category pairs into their constituent metrics. */
export function availList(state: WizardState): AvailableMetric[] {
  const src = curSource(state)
  const out: AvailableMetric[] = []
  const seen: Record<string, true> = {}
  if (!src) return out
  state.addedPairs.forEach((p) => {
    const cat = src.categories.find((c) => c.name === p.category)
    const sub = cat && cat.subs.find((s) => s.name === p.sub)
    if (sub) {
      sub.metrics.forEach((m) => {
        const key = `${p.category}::${p.sub}::${m.name}`
        if (!seen[key]) {
          seen[key] = true
          out.push({ key, name: m.name, unit: m.unit, cat: p.category, sub: p.sub })
        }
      })
    }
  })
  return out
}

export function selectedList(state: WizardState): AvailableMetric[] {
  return availList(state).filter((m) => state.selectedMetrics[m.key])
}

export interface ColumnCandidate {
  id: string
  label: string
  cat: string
}

export function columnCandidates(state: WizardState): ColumnCandidate[] {
  const cats = [...new Set(selectedList(state).map((m) => m.cat))]
  const seen: Record<string, true> = {}
  const out: ColumnCandidate[] = []
  cats.forEach((cat) => {
    ;(fieldsByCategory[cat] || []).forEach((field) => {
      if (!seen[field]) {
        seen[field] = true
        out.push({ id: field, label: field, cat })
      }
    })
  })
  return out
}
