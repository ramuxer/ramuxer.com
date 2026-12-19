// Header controls: the RK logo, the "Let's work together" contact menu, and the light/dark/system switch.
import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Download01, Mail01, Monitor01, Moon01, Sun } from '@untitledui/icons'

export const EMAIL = 'ramuxer@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/ramuxer/'
export const BOOK_CALL = 'https://calendly.com/ramuxer/30min'
// Built from v2/resume/resume.html by `node resume/build-pdf.mjs`. Set to null to fall back to the About page.
export const RESUME_PDF: string | null = '/ramamoorthy-kumar-resume.pdf'

/** RK mark: the initials with the accent dot after them, no container. Text, so it follows the theme colours. */
export function Logo() {
  return (
    <span className="brand-logo" aria-hidden="true">
      RK<span className="brand-dot" />
    </span>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.84v1.5h.06c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.81 2.55 4.81 5.87v5.58h-4v-4.95c0-1.18-.02-2.7-1.7-2.7-1.7 0-1.96 1.28-1.96 2.61v5.04h-4v-11Z" />
    </svg>
  )
}

/**
 * A header dropdown that opens on hover for mouse users and on click/tap or Enter for everyone else.
 * Closes on pointer leave (after a short grace period), Escape, focus leaving, or a click outside.
 */
function useHoverMenu() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const show = () => {
    window.clearTimeout(timer.current)
    setOpen(true)
  }
  const hide = (delay = 140) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), delay)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        root.current?.querySelector<HTMLButtonElement>('button')?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return {
    open,
    toggle: () => setOpen((o) => !o),
    close: () => setOpen(false),
    rootProps: {
      ref: root,
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && show(),
      onPointerLeave: (e: React.PointerEvent) => e.pointerType === 'mouse' && hide(),
      onBlur: (e: React.FocusEvent) => {
        if (!root.current?.contains(e.relatedTarget as Node)) hide(0)
      },
    },
  }
}

/** "Let's work together": email, LinkedIn and the résumé PDF. */
export function ContactMenu() {
  const menu = useHoverMenu()
  return (
    <div className="contact" {...menu.rootProps}>
      <button type="button" className="pill contact-btn" aria-expanded={menu.open} aria-controls="contact-menu" onClick={menu.toggle}>
        Let&rsquo;s work together <ChevronDown className="pill-chev" width={16} height={16} aria-hidden="true" />
      </button>
      <div id="contact-menu" className="menu-pop" hidden={!menu.open}>
        <ul className="menu" aria-label="Contact Ramamoorthy Kumar">
          <li>
            <a className="menu-item" href={`mailto:${EMAIL}`}>
              <Mail01 width={18} height={18} aria-hidden="true" />
              <span className="mi-text">
                <span className="mi-label">Email</span>
                <span className="mi-sub">{EMAIL}</span>
              </span>
            </a>
          </li>
          <li>
            <a className="menu-item" href={LINKEDIN} target="_blank" rel="noopener">
              <LinkedInIcon />
              <span className="mi-label">LinkedIn</span>
            </a>
          </li>
          <li>
            {RESUME_PDF ? (
              <a className="menu-item" href={RESUME_PDF} download>
                <Download01 width={18} height={18} aria-hidden="true" />
                <span className="mi-text">
                  <span className="mi-label">Download résumé</span>
                  <span className="mi-sub">PDF</span>
                </span>
              </a>
            ) : (
              <a className="menu-item" href="/about#resume">
                <Download01 width={18} height={18} aria-hidden="true" />
                <span className="mi-label">Résumé</span>
              </a>
            )}
          </li>
        </ul>
      </div>
    </div>
  )
}

type Mode = 'system' | 'light' | 'dark'
function storedMode(): Mode {
  try {
    const t = localStorage.getItem('rk-theme')
    return t === 'light' || t === 'dark' ? t : 'system'
  } catch {
    return 'system'
  }
}

const modes: { id: Mode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', Icon: Sun },
  { id: 'dark', label: 'Dark', Icon: Moon01 },
  { id: 'system', label: 'System', Icon: Monitor01 },
]

/** One icon for the current colour mode; the other choices drop down on hover (or click/tap). */
export function ThemeSwitch() {
  const [mode, setMode] = useState<Mode>(storedMode)
  const menu = useHoverMenu()
  useEffect(() => {
    const root = document.documentElement
    if (mode === 'system') delete root.dataset.theme
    else root.dataset.theme = mode
    try {
      if (mode === 'system') localStorage.removeItem('rk-theme')
      else localStorage.setItem('rk-theme', mode)
    } catch {
      /* storage unavailable: the mode still applies for this visit */
    }
  }, [mode])
  const current = modes.find((m) => m.id === mode)!
  return (
    <div className="theme-menu" {...menu.rootProps}>
      <button
        type="button"
        className="theme-trigger"
        aria-label={`Colour mode: ${current.label}. Change`}
        aria-expanded={menu.open}
        aria-controls="theme-options"
        onClick={menu.toggle}
      >
        <current.Icon width={17} height={17} aria-hidden="true" />
      </button>
      <div id="theme-options" className="menu-pop theme-pop" hidden={!menu.open}>
        <ul className="menu" aria-label="Colour mode">
          {modes.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                type="button"
                className="menu-item"
                aria-pressed={id === mode}
                onClick={() => {
                  setMode(id)
                  menu.close()
                }}
              >
                <Icon width={17} height={17} aria-hidden="true" />
                <span className="mi-label">{label}</span>
                {id === mode && <Check className="mi-check" width={16} height={16} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
