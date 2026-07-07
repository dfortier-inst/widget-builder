import { theme as canvas } from '@instructure/canvas-theme'
import type { Theme } from '@instructure/ui-themes'
import { color, radius, shadow } from './tokens'

/**
 * "rebrandLight (AA)" isn't published as a standalone InstUI theme yet, but its
 * token table (see the design brief) maps 1:1 onto the legacy `canvas` theme's
 * `colors.ui` semantic map -- just with a handful of updated hex values (title/
 * datapoint text, dividers, strokes) for the brand refresh. Rather than inventing
 * a theme shape, this clones `canvas` and overrides exactly those tokens, plus the
 * shadow/radius values called out in the brief. This object is applied once, via
 * <InstUISettingsProvider theme={appTheme}> at the app root -- never per component.
 */
export const appTheme: Theme = {
  ...canvas,
  colors: {
    ...canvas.colors,
    ui: {
      ...canvas.colors.ui,
      textTitle: color.textTitle,
      textDatapoint: color.textDatapoint,
      lineDivider: color.lineDivider,
      lineStroke: color.lineStroke,
      surfaceDivider: color.lineDivider,
      textError: color.danger,
      iconError: color.danger,
      surfaceError: color.danger,
    },
    // `contrasts` is what component theme generators actually read (e.g. View's
    // border color, TextInput/RadioInput borders, Tag/Pill chrome) -- overriding
    // the `ui` map above isn't enough on its own to move those component visuals.
    contrasts: {
      ...canvas.colors.contrasts,
      grey1424: color.lineStroke, // default border rung (View, Tag, inputs)
      grey1214: color.lineDivider, // divider / hover-tint rung
      grey3045: color.lineStroke, // TextInput/RadioInput border rung
      red4570: color.danger,
      red5782: color.danger,
      blue5782: color.attentionHover, // primary button/link hover-active rung
    },
  },
  shadows: {
    ...canvas.shadows,
    resting: shadow.resting,
    card: shadow.resting,
    above: shadow.hover,
    cardHover: shadow.hover,
  },
  borders: {
    ...canvas.borders,
    radiusLarge: radius.card,
    radiusMedium: radius.inner,
  },
  typography: {
    ...canvas.typography,
    // Text's smallest size ("x-small") is used for field labels throughout the
    // form; nudged from 12px to the brief's 13px. Nothing else in the app reads
    // this rung, so it's safe to move globally rather than per instance.
    fontSizeXSmall: '0.8125rem',
  },
  // Applied once, here, at the theme root -- not per component instance. Headings
  // need an exact 24px/20px, 700-weight ramp (h1/h2) and a slightly darker title
  // color than body text; every other component keeps the shared `contrasts`
  // overrides above.
  componentOverrides: {
    Heading: {
      primaryColor: color.textTitle,
      h1FontSize: '24px',
      h1FontWeight: 700,
      h2FontSize: '20px',
      h2FontWeight: 700,
    },
  },
} as Theme & { componentOverrides: Record<string, Record<string, string | number>> }
