'use client'

import { useEffect, useState } from 'react'

/** The value, updated only once it has stopped changing for `delay` ms (e.g. typing pauses). */
export function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
