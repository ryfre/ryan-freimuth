import { useEffect, useState } from 'react'

const systemPrefersDark = () => globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false

function initialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* storage blocked */
  }
  return systemPrefersDark() ? 'dark' : 'light'
}

/** Light/dark theme that starts from the system setting and remembers the visitor's choice. */
export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  const toggle = () =>
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {
        /* storage blocked */
      }
      return next
    })
  return [theme, toggle]
}
