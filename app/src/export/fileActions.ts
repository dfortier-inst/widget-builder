export function downloadJson(filenameBase: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${(filenameBase || 'ngc-widget').replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Clipboard API can be unavailable (older browsers, insecure context) --
    // the caller still resolves so the UI doesn't hang on a rejected promise.
  }
}
