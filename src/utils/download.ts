/** Trigger browser download for a same-origin URL. */
export function downloadByUrl(url: string, filename?: string) {
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename || url.split('/').pop() || 'download'
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}
