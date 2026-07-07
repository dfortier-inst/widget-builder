/**
 * Design tokens from the NGC widget builder brief (InstUI "rebrandLight (AA)").
 * These exact hex/spacing/radius/shadow values aren't all reachable through InstUI's
 * enumerated component props (e.g. View's `background`/`borderColor` take semantic
 * names, not arbitrary hex), so this file is the single source of truth for the
 * custom chrome pieces (progress track, purpose cards, chart icons, status pills,
 * monitoring rows) that sit alongside real InstUI form components.
 *
 * Wherever InstUI's own theme can carry a token (colors.ui, shadows, borders), it's
 * set once in `appTheme.ts` instead of duplicated here.
 */
export const color = {
  pageBg: '#F2F4F4',
  cardBg: '#FFFFFF',
  cardSecondaryBg: '#F2F4F4',
  textTitle: '#1A2B36',
  textBody: '#273540',
  textDatapoint: '#8895A0',
  lineDivider: '#ECEEF0',
  lineStroke: '#E0E4E8',
  attention: '#2B7ABC',
  attentionHover: '#23649C',
  danger: '#C7000B',
  successBg: '#EAF7EE',
  successText: '#015E2A',
  warningBg: '#FDF3E8',
  warningText: '#8A3D00',
  aiBorder: '#C5B8F0',
  aiIcon: '#6B4ECC',
  aiBg: '#F1EEFB',
  infoBg: '#EAF3FB',
} as const;

export const space = {
  cardLarge: '24px',
  cardMedium: '20px',
  space24: '24px',
  space16: '16px',
  space8: '8px',
} as const;

export const radius = {
  card: '16px',
  inner: '8px',
} as const;

export const shadow = {
  resting: '0 2px 8px rgba(0,0,0,0.07)',
  hover: '0 6px 20px rgba(0,0,0,0.12)',
} as const;

export const type = {
  pageTitle: { size: '24px', weight: 700 },
  stepTitle: { size: '20px', weight: 700 },
  fieldLabel: { size: '13px', weight: 700 },
  body: { size: '14px', weight: 400 },
  micro: { size: '11px', weight: 400 },
} as const;
