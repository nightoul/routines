import { useState } from 'react'

// The filters are remembered for the browser tab's session, so going to a page and back keeps
// them. Storage can be blocked; then nothing is remembered.
function read(key: string) {
  try {
    return sessionStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

function remember(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    // not remembered
  }
}

// A remembered filter, '' meaning "all". A saved value that's no longer among the options
// (the entry was removed) also counts as "all".
export function useFilter(key: string, options: string[]) {
  const [value, setValue] = useState(() => {
    const saved = read(key)
    return options.includes(saved) ? saved : ''
  })
  const choose = (next: string) => {
    setValue(next)
    remember(key, next)
  }
  return [value, choose] as const
}
