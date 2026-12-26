import { useEffect, useRef, useState, type ReactNode } from 'react'

type Language = { code: string; name: string; flag: ReactNode }

// Flags are small inline SVGs (24x16) so they need no files and stay crisp.
const languages: Language[] = [
  {
    code: 'cs',
    name: 'Čeština',
    flag: (
      <>
        <rect width="24" height="8" fill="#f2f2f2" />
        <rect y="8" width="24" height="8" fill="#d7141a" />
        <path d="M0 0 12 8 0 16Z" fill="#11457e" />
      </>
    ),
  },
  {
    code: 'en',
    name: 'English',
    flag: (
      <>
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 24 16M24 0 0 16" stroke="#f2f2f2" strokeWidth="3" />
        <path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" strokeWidth="1" />
        <path d="M12 0v16M0 8h24" stroke="#f2f2f2" strokeWidth="5" />
        <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3" />
      </>
    ),
  },
  {
    code: 'pt',
    name: 'Português',
    flag: (
      <>
        <rect width="24" height="16" fill="#da291c" />
        <rect width="9.5" height="16" fill="#046a38" />
        <circle cx="9.5" cy="8" r="3.2" fill="#ffd100" />
        <circle cx="9.5" cy="8" r="1.7" fill="#da291c" />
      </>
    ),
  },
  {
    code: 'ru',
    name: 'Русский',
    flag: (
      <>
        <rect width="24" height="5.34" fill="#f2f2f2" />
        <rect y="5.33" width="24" height="5.34" fill="#0039a6" />
        <rect y="10.66" width="24" height="5.34" fill="#d52b1e" />
      </>
    ),
  },
  {
    code: 'it',
    name: 'Italiano',
    flag: (
      <>
        <rect width="8" height="16" fill="#009246" />
        <rect x="8" width="8" height="16" fill="#f2f2f2" />
        <rect x="16" width="8" height="16" fill="#ce2b37" />
      </>
    ),
  },
  {
    code: 'de',
    name: 'Deutsch',
    flag: (
      <>
        <rect width="24" height="5.34" fill="#111" />
        <rect y="5.33" width="24" height="5.34" fill="#dd0000" />
        <rect y="10.66" width="24" height="5.34" fill="#ffce00" />
      </>
    ),
  },
]

function Flag({ children }: { children: ReactNode }) {
  return (
    <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
      <clipPath id="lang-clip"><rect width="24" height="16" rx="2.5" /></clipPath>
      <g clipPath="url(#lang-clip)">{children}</g>
    </svg>
  )
}

// Visual only for now: choosing a language just updates the picker.
function LanguagePicker() {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('cs')
  const root = useRef<HTMLDivElement>(null)
  const current = languages.find((language) => language.code === code) ?? languages[0]

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return
      if (event instanceof MouseEvent && root.current?.contains(event.target as Node)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div className="lang-picker" ref={root}>
      <button className="lang-trigger" type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`Language: ${current.name}`} onClick={() => setOpen(!open)}>
        <Flag>{current.flag}</Flag>
        <span>{current.code}</span>
        <svg className="lang-caret" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
      </button>
      {open && (
        <ul className="lang-menu" role="listbox" aria-label="Language">
          {languages.map((language) => (
            <li key={language.code} role="option" aria-selected={language.code === code}>
              <button type="button" onClick={() => { setCode(language.code); setOpen(false) }}>
                <Flag>{language.flag}</Flag>
                <span className="lang-name">{language.name}</span>
                <span className="lang-code">{language.code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LanguagePicker
