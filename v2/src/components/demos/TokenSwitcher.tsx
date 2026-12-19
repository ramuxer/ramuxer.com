// One component re-themed by tokens alone: theme, density and radius. The sample card's markup never changes.
import { useState, type CSSProperties } from 'react'
import { ToggleButton, ToggleButtonGroup, type Key } from 'react-aria-components'

type Theme = 'light' | 'dark'
type Density = 'comfortable' | 'compact'
type Radius = 'sharp' | 'soft' | 'round'

const themes: Record<Theme, Record<string, string>> = {
  light: { '--t-bg': '#FFFFFF', '--t-ink': '#141414', '--t-muted': '#525252', '--t-rule': '#E5E5E5', '--t-accent': '#C01048' },
  dark: { '--t-bg': '#171A1F', '--t-ink': '#ECEDF0', '--t-muted': '#9AA0AA', '--t-rule': '#262A31', '--t-accent': '#FF5C85' },
}
const space: Record<Density, string> = { comfortable: '16px', compact: '8px' }
const radius: Record<Radius, string> = { sharp: '2px', soft: '10px', round: '22px' }

function withTransition(fn: () => void) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (doc.startViewTransition && !reduce) doc.startViewTransition(fn)
  else fn()
}

function Group<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: T[]; onChange: (v: T) => void }) {
  return (
    <div className="demo-group">
      <span className="demo-label" id={`tok-${label}`}>{label}</span>
      <ToggleButtonGroup
        aria-labelledby={`tok-${label}`}
        className="demo-toggles"
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[value]}
        onSelectionChange={(keys: Set<Key>) => {
          const k = [...keys][0] as T | undefined
          if (k) withTransition(() => onChange(k))
        }}
      >
        {options.map((o) => (
          <ToggleButton key={o} id={o} className="demo-toggle">
            {o[0].toUpperCase() + o.slice(1)}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  )
}

export default function TokenSwitcher() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [density, setDensity] = useState<Density>('comfortable')
  const [rad, setRad] = useState<Radius>('soft')
  const tokens = { ...themes[theme], '--t-space': space[density], '--t-radius': radius[rad] } as CSSProperties
  return (
    <div className="demo demo-tokens">
      <div className="demo-controls">
        <Group label="Theme" value={theme} options={['light', 'dark']} onChange={setTheme} />
        <Group label="Density" value={density} options={['comfortable', 'compact']} onChange={setDensity} />
        <Group label="Radius" value={rad} options={['sharp', 'soft', 'round']} onChange={setRad} />
      </div>
      <div className="tok-card" style={tokens}>
        <div className="tok-row">
          <span className="tok-title">Access review</span>
          <span className="tok-badge">Due Friday</span>
        </div>
        <p className="tok-text">Some people still need to confirm their access. Assign a reviewer to finish it.</p>
        <div className="tok-row">
          <button type="button" className="tok-btn">Assign reviewer</button>
          <button type="button" className="tok-btn ghost">Later</button>
        </div>
      </div>
      <p className="demo-caption" aria-live="polite">
        Tokens now: theme <code>{theme}</code>, space <code>{space[density]}</code>, radius <code>{radius[rad]}</code>. The component code didn’t change.
      </p>
    </div>
  )
}
