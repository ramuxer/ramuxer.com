// Before / After for Phoenix's information architecture: modules you hunted across, against four questions.
import { useState } from 'react'
import { ToggleButton, ToggleButtonGroup, type Key } from 'react-aria-components'
import { Label } from '../ui'
import { phoenixAfter, phoenixBefore } from './content'

export default function BeforeAfter() {
  const [view, setView] = useState<'before' | 'after'>('before')
  const before = view === 'before'
  return (
    <div className="demo demo-ba">
      <ToggleButtonGroup
        aria-label="Show the navigation before or after Phoenix"
        className="demo-toggles"
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[view]}
        onSelectionChange={(k: Set<Key>) => setView(([...k][0] as 'before' | 'after') ?? view)}
      >
        <ToggleButton id="before" className="demo-toggle" aria-controls="ba-panel">Before</ToggleButton>
        <ToggleButton id="after" className="demo-toggle" aria-controls="ba-panel">After</ToggleButton>
      </ToggleButtonGroup>
      <div id="ba-panel" className="ba-panel" aria-live="polite">
        <p className="ba-head">
          {before ? 'A module for every domain: 259 routes' : 'Every page answers one of four questions'} <Label kind="prototype" />
        </p>
        <ul className={before ? 'ba-list many' : 'ba-list few'}>
          {(before ? phoenixBefore : phoenixAfter).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="demo-caption">
          {before ? 'You hunted across all of these to build your own to-do list.' : 'The rest is a filter or ⌘K away.'}
        </p>
      </div>
    </div>
  )
}
