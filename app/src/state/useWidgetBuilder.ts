import { useCallback, useMemo, useState } from 'react'
import { MAX_METRICS, recommend } from '../data/options'
import type { AiInsightStatus, AlertBehavior, DisplayMode, MonitoringMode, PurposeId } from '../data/types'
import { availList, columnCandidates, curSource, selectedList } from './selectors'
import { initialWizardState, type WizardState } from './types'

export const stepTitles = ['Identity', 'Data', 'Type', 'Monitoring', 'Actions', 'Review']
export const nextLabels = [
  'Next: what data powers this? →',
  'Next: how will it look? →',
  'Next: set up monitoring →',
  'Next: what can users do? →',
  'Next: review your widget →',
  'Create widget',
]

export interface WizardOptions {
  requireWidgetName?: boolean
  blockAdvanceWithoutMetrics?: boolean
}

function scrollTop() {
  try {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch {
    window.scrollTo(0, 0)
  }
}

export function useWidgetBuilder(opts: WizardOptions = {}) {
  const requireWidgetName = opts.requireWidgetName !== false
  const blockAdvanceWithoutMetrics = opts.blockAdvanceWithoutMetrics !== false

  const [state, setState] = useState<WizardState>(initialWizardState)

  const patch = useCallback((p: Partial<WizardState> | ((s: WizardState) => Partial<WizardState>)) => {
    setState((s) => ({ ...s, ...(typeof p === 'function' ? p(s) : p) }))
  }, [])

  const goto = useCallback((n: number) => {
    patch({ step: n, step1Error: false, dataError: '', typeError: false })
    scrollTop()
  }, [patch])

  // ---- derived (recomputed from state; no separate cache needed for a form this size) ----
  const src = useMemo(() => curSource(state), [state])
  const avail = useMemo(() => availList(state), [state])
  const selList = useMemo(() => selectedList(state), [state])
  const n = selList.length
  const candidates = useMemo(() => columnCandidates(state), [state])
  const rec = state.vizPurpose ? recommend(state.vizPurpose, n) : null

  // ---- Step 1 ----
  const setWidgetName = useCallback((v: string) => patch({ widgetName: v, step1Error: false }), [patch])
  const setWidgetDescription = useCallback((v: string) => patch({ widgetDescription: v }), [patch])
  const setCategory = useCallback((v: string) => patch({ category: v }), [patch])
  const toggleRole = useCallback((role: string) => {
    patch((s) => {
      const roles = { ...s.roles }
      if (roles[role]) delete roles[role]
      else roles[role] = true
      return { roles }
    })
  }, [patch])

  // ---- Step 2 ----
  const setDataSource = useCallback((v: string) => patch({
    dataSource: v, catDraft: '', subDraft: '', addedPairs: [], selectedMetrics: {},
    monitoring: {}, metricSearch: '', vizPurpose: '',
  }), [patch])
  const setRefreshRate = useCallback((v: string) => patch({ refreshRate: v }), [patch])
  const setCatDraft = useCallback((v: string) => patch({ catDraft: v, subDraft: '' }), [patch])
  const setSubDraft = useCallback((v: string) => patch({ subDraft: v }), [patch])
  const addPair = useCallback(() => {
    patch((s) => {
      if (!s.catDraft || !s.subDraft) return {}
      if (s.addedPairs.some((p) => p.category === s.catDraft && p.sub === s.subDraft)) return { subDraft: '' }
      return { addedPairs: [...s.addedPairs, { category: s.catDraft, sub: s.subDraft }], subDraft: '' }
    })
  }, [patch])
  const removePair = useCallback((i: number) => {
    patch((s) => ({ addedPairs: s.addedPairs.filter((_, idx) => idx !== i) }))
  }, [patch])
  const setMetricSearch = useCallback((v: string) => patch({ metricSearch: v }), [patch])
  const toggleMetric = useCallback((key: string) => {
    patch((s) => {
      const sel = { ...s.selectedMetrics }
      if (sel[key]) delete sel[key]
      else {
        if (Object.keys(sel).length >= MAX_METRICS) return {}
        sel[key] = true
      }
      return { selectedMetrics: sel, dataError: '' }
    })
  }, [patch])
  const toggleFilter = useCallback((f: string) => {
    patch((s) => {
      const filters = { ...s.filters }
      if (filters[f]) delete filters[f]
      else filters[f] = true
      return { filters }
    })
  }, [patch])
  const setDisplayMode = useCallback((mode: DisplayMode) => patch({ displayMode: mode }), [patch])
  const toggleColumn = useCallback((id: string) => {
    patch((s) => {
      const cols = { ...s.tableColumns }
      if (cols[id]) delete cols[id]
      else cols[id] = true
      return { tableColumns: cols }
    })
  }, [patch])

  // ---- Step 3 ----
  const setVizDescription = useCallback((v: string) => patch({ vizDescription: v }), [patch])
  const selectPurpose = useCallback((id: PurposeId) => patch({ vizPurpose: id, typeError: false }), [patch])

  // ---- Step 4 ----
  const setMonitoring = useCallback((key: string, mode: MonitoringMode) => {
    patch((s) => ({ monitoring: { ...s.monitoring, [key]: mode } }))
  }, [patch])
  const setAlertBehavior = useCallback((v: AlertBehavior) => patch({ alertBehavior: v }), [patch])

  // ---- Step 5 ----
  const toggleAction = useCallback((action: string) => {
    patch((s) => {
      const actions = { ...s.actions }
      if (actions[action]) delete actions[action]
      else actions[action] = true
      return { actions }
    })
  }, [patch])
  const setAiInsight = useCallback((v: AiInsightStatus) => patch({ aiInsight: v }), [patch])
  const setAiDescription = useCallback((v: string) => patch({ aiDescription: v }), [patch])

  // ---- Navigation ----
  const onNext = useCallback(() => {
    setState((s) => {
      const st = s.step
      if (st === 1 && requireWidgetName && !s.widgetName.trim()) return { ...s, step1Error: true }
      if (st === 2 && blockAdvanceWithoutMetrics && selectedList(s).length === 0) {
        return { ...s, dataError: 'Select at least one metric before choosing a chart type.' }
      }
      if (st === 3 && blockAdvanceWithoutMetrics && !s.vizPurpose) return { ...s, typeError: true }
      if (st === 6) {
        scrollTop()
        return { ...s, created: true }
      }
      scrollTop()
      return { ...s, step: st + 1, step1Error: false, dataError: '', typeError: false }
    })
  }, [requireWidgetName, blockAdvanceWithoutMetrics])
  const onBack = useCallback(() => goto(state.step - 1), [goto, state.step])

  return {
    state,
    src,
    avail,
    selList,
    n,
    candidates,
    rec,
    goto,
    onNext,
    onBack,
    setWidgetName,
    setWidgetDescription,
    setCategory,
    toggleRole,
    setDataSource,
    setRefreshRate,
    setCatDraft,
    setSubDraft,
    addPair,
    removePair,
    setMetricSearch,
    toggleMetric,
    toggleFilter,
    setDisplayMode,
    toggleColumn,
    setVizDescription,
    selectPurpose,
    setMonitoring,
    setAlertBehavior,
    toggleAction,
    setAiInsight,
    setAiDescription,
  }
}

export type WidgetBuilder = ReturnType<typeof useWidgetBuilder>
