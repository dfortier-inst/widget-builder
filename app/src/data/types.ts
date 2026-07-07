export type MetricUnit = 'Count' | '%' | 'Minutes' | 'Days' | 'Seconds'

export interface MetricDef {
  name: string
  unit: MetricUnit
}

export interface SubCategoryDef {
  name: string
  metrics: MetricDef[]
}

export interface CategoryDef {
  name: string
  subs: SubCategoryDef[]
}

export interface DataSourceDef {
  id: string
  name: string
  categories: CategoryDef[]
}

export interface CategoryPair {
  category: string
  sub: string
}

/** A metric flattened out of the source catalog, tagged with where it came from. */
export interface AvailableMetric {
  key: string
  name: string
  unit: MetricUnit
  cat: string
  sub: string
}

export interface ChartOption {
  id: string
  viz: 'kpi' | 'bar' | 'line' | 'donut'
  sub: string
  name: string
  desc: string
  min: number
  max: number
  icon: 'kpi' | 'bar' | 'line' | 'donut'
}

export type PurposeId = 'comparison' | 'correlation' | 'distribution' | 'partToWhole' | 'trend'

export interface PurposeOption {
  id: PurposeId
  name: string
  desc: string
}

export type DisplayMode = 'chart' | 'table' | 'both'

export type MonitoringMode = 'None' | 'Goal' | 'Alert' | 'Both'

export type AlertBehavior = 'Pill on card' | 'Email' | 'Both'

export type AiInsightStatus = 'No AI insight' | 'Available now (Phase 1)' | 'Planned (Phase 2)'
