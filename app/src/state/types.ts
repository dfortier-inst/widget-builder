import type {
  AiInsightStatus,
  AlertBehavior,
  CategoryPair,
  DisplayMode,
  MonitoringMode,
  PurposeId,
} from '../data/types'

export interface WizardState {
  step: number

  // Step 1 -- Identity
  widgetName: string
  widgetDescription: string
  category: string
  roles: Record<string, boolean>

  // Step 2 -- Data
  dataSource: string
  refreshRate: string
  catDraft: string
  subDraft: string
  addedPairs: CategoryPair[]
  metricSearch: string
  selectedMetrics: Record<string, boolean>
  filters: Record<string, boolean>
  displayMode: DisplayMode
  tableColumns: Record<string, boolean>

  // Step 3 -- Type (visualization purpose + recommendation)
  vizPurpose: PurposeId | ''
  vizDescription: string

  // Step 4 -- Monitoring
  monitoring: Record<string, MonitoringMode>
  alertBehavior: AlertBehavior

  // Step 5 -- Actions
  actions: Record<string, boolean>
  aiInsight: AiInsightStatus
  aiDescription: string

  // Validation / meta
  step1Error: boolean
  dataError: string
  typeError: boolean
  created: boolean
}

export const initialWizardState: WizardState = {
  step: 1,
  widgetName: '',
  widgetDescription: '',
  category: '',
  roles: {},
  dataSource: '',
  refreshRate: 'Daily',
  catDraft: '',
  subDraft: '',
  addedPairs: [],
  metricSearch: '',
  selectedMetrics: {},
  filters: {},
  displayMode: 'chart',
  tableColumns: {},
  vizPurpose: '',
  vizDescription: '',
  monitoring: {},
  alertBehavior: 'Pill on card',
  actions: {},
  aiInsight: 'No AI insight',
  aiDescription: '',
  step1Error: false,
  dataError: '',
  typeError: false,
  created: false,
}
