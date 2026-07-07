import type { WidgetDefinition } from './buildDefinition'

/**
 * Where the finished widget definition should eventually be POSTed is still
 * undecided (see project README/handoff notes). Until that's settled, "Create
 * widget" doesn't send anything anywhere -- it just confirms locally and points
 * people at Download JSON / Copy Markdown to hand the definition off by hand.
 *
 * When a destination exists, wire it in here (e.g. read `VITE_WIDGET_SUBMIT_URL`
 * from the environment and `fetch(url, { method: 'POST', body: JSON.stringify(definition) })`)
 * -- every call site already awaits this function, so no other code needs to change.
 */
export async function submitWidget(definition: WidgetDefinition): Promise<{ submitted: boolean }> {
  const endpoint = import.meta.env.VITE_WIDGET_SUBMIT_URL as string | undefined
  if (!endpoint) {
    // eslint-disable-next-line no-console
    console.info('[submitWidget] no submit endpoint configured yet -- widget definition kept local only.', definition)
    return { submitted: false }
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(definition),
  })
  if (!res.ok) throw new Error(`Widget submission failed (${res.status})`)
  return { submitted: true }
}
