import { useCallback, useEffect, useRef, useState } from 'react'

function legacyCopy(text: string): boolean {
  const el = document.createElement('textarea')
  el.value = text
  el.setAttribute('readonly', '')
  el.style.position = 'fixed'
  el.style.opacity = '0'
  document.body.appendChild(el)
  el.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(el)
  return ok
}

/** Copy text to the clipboard; `copiedKey` holds the key of the last successful copy for ~2s. */
export function useCopy(resetMs = 2000) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = useCallback(
    async (key: string, text: string) => {
      let ok = false
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text)
          ok = true
        } catch {
          ok = legacyCopy(text)
        }
      } else {
        ok = legacyCopy(text)
      }
      if (!ok) return false
      setCopiedKey(key)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopiedKey(null), resetMs)
      return true
    },
    [resetMs],
  )

  return { copiedKey, copy }
}
