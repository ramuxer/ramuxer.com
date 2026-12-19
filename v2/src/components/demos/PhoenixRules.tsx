// Phoenix: three rules you can press. Five states per widget, AI that cites, a person decides.
import { useState } from 'react'
import { Button, ToggleButton, ToggleButtonGroup, type Key } from 'react-aria-components'
import { citedFigures, pendingAutomate, pendingGovern, reassignRows, widgetStates, type WidgetState } from './content'

function WidgetStates() {
  const [state, setState] = useState<WidgetState>('Ready')
  const [landed, setLanded] = useState('')
  const groups: [string, typeof pendingGovern][] = [
    ['Pending in Govern', pendingGovern],
    ['Pending in Automate', pendingAutomate],
  ]
  return (
    <div>
      <p className="demo-sub"><b>Nothing ever just goes blank.</b> Flip through the states. Then press Open to see where it lands.</p>
      <ToggleButtonGroup aria-label="Widget state" className="demo-toggles" selectionMode="single" disallowEmptySelection selectedKeys={[state]}
        onSelectionChange={(k: Set<Key>) => { const v = [...k][0] as WidgetState | undefined; if (v) { setState(v); setLanded('') } }}>
        {widgetStates.map((s) => <ToggleButton key={s} id={s} className="demo-toggle">{s}</ToggleButton>)}
      </ToggleButtonGroup>
      <div className="demo-screen">
        <p className="demo-card-title">Home · widgets</p>
        {state === 'Ready' && (
          <>
            <p className="demo-since">Since your last visit: 2 newly overdue · 28 automations ran · 6 AI actions</p>
            {groups.map(([title, rows]) => (
              <div key={title} className="demo-widget">
                <p className="demo-widget-h">{title} <span>7</span></p>
                <ul>
                  {rows.map((r) => (
                    <li key={r.what}>
                      <span><b>{r.what}</b> <small>{r.who}</small></span>
                      <Button className="demo-open" onPress={() => setLanded(`Lands on ${r.lands}.`)}>Open</Button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
        )}
        {state === 'Loading' && <div className="demo-skeleton" aria-label="Loading">{[0, 1, 2, 3].map((i) => <span key={i} />)}</div>}
        {state === 'Couldn’t load' && <p className="demo-msg demo-ai">This widget couldn’t load. The rest of Home still works. <Button className="demo-open">Try again</Button></p>}
        {state === 'Empty' && <p className="demo-msg demo-ai">Nothing is pending here yet.</p>}
        {state === 'All done' && <p className="demo-msg demo-ai">All done. Nothing needs you right now.</p>}
      </div>
      <p className="demo-caption" aria-live="polite">{landed || 'Press Open on a row.'}</p>
    </div>
  )
}

const figureWord = /\b(\d[\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|both|all|half|none|several|dozen)\b/i

function AiCites() {
  const [picked, setPicked] = useState<number | null>(null)
  const [draft, setDraft] = useState('')
  const [verdict, setVerdict] = useState('')
  const check = () => {
    const hit = draft.replace(/\[[^\]]*\]/g, '').match(figureWord)
    setVerdict(!draft.trim() ? '' : hit ? `Refused: “${hit[0]}” is a figure with no source.` : 'Accepted: no figure without a source.')
  }
  const [a, b, c] = citedFigures
  const fig = (i: number, text: string) => (
    <Button className={picked === i ? 'demo-fig on' : 'demo-fig'} onPress={() => setPicked(i)}>{text}</Button>
  )
  return (
    <div>
      <p className="demo-sub"><b>Prose can’t sneak in a number.</b> Every figure is a button. Press one.</p>
      <div className="demo-screen">
        <p className="demo-msg demo-you">Are we ready for the SOC 2 audit?</p>
        <p className="demo-msg demo-ai">
          Not yet. The audit is in {fig(0, a.text)}, and {fig(1, b.text)}. {fig(2, c.text)}, because Kandji MDM last reported 3 days ago.
        </p>
      </div>
      <p className="demo-caption" aria-live="polite">{picked === null ? 'Press a figure to see its source.' : `Source: ${citedFigures[picked].source}.`}</p>
      <p className="demo-sub">Figures only enter with their source attached. Try writing one without.</p>
      <div className="demo-field">
        <label className="demo-label" htmlFor="cite-draft">Write a sentence for the assistant</label>
        <div className="demo-field-row">
          <input id="cite-draft" className="demo-input" placeholder="e.g. Both reviews are late." value={draft}
            onChange={(e) => { setDraft(e.target.value); setVerdict('') }} onKeyDown={(e) => e.key === 'Enter' && check()} />
          <Button className="demo-toggle" onPress={check}>Check</Button>
        </div>
      </div>
      <p className="demo-caption" role="status">{verdict}</p>
    </div>
  )
}

function PersonDecides() {
  const [read, setRead] = useState(false)
  const [done, setDone] = useState(false)
  const pending = reassignRows.filter((r) => r.state === 'pending').length
  return (
    <div>
      <p className="demo-sub"><b>You see the diff before anything moves.</b> Confirm stays off until you’ve read it. Decided rows never move.</p>
      <div className="demo-screen">
        <p className="demo-card-title">Reassign · Access review</p>
        <p className="demo-msg demo-ai">Marcus Lim has left. Move his open rows to Priya Sharma?</p>
        <ul className="demo-drafts">
          {reassignRows.map((r) => (
            <li key={r.system}>
              <span><b>{r.system}</b>, {r.person}</span>
              {r.state === 'pending' ? (
                <span className={done ? 'demo-tag ok' : 'demo-tag ask'}>{done ? 'Moved to Priya Sharma' : 'Moves to Priya Sharma · Pending'}</span>
              ) : (
                <span className="demo-tag">Decided, stays put · {r.state}</span>
              )}
            </li>
          ))}
        </ul>
        <label className="demo-check">
          <input type="checkbox" checked={read} disabled={done} onChange={(e) => setRead(e.target.checked)} /> I’ve read what changes and what stays
        </label>
        <div className="demo-toggles">
          <Button className="demo-toggle primary" isDisabled={!read || done} onPress={() => setDone(true)}>Reassign {pending} rows</Button>
          <Button className="demo-toggle" onPress={() => { setDone(false); setRead(false) }}>Reset</Button>
        </div>
      </div>
      <p className="demo-caption" aria-live="polite">{done ? `${pending} rows moved. The 2 decided rows stayed put.` : read ? 'Confirm is on.' : 'Confirm is off until you tick the box.'}</p>
    </div>
  )
}

const rules = [
  { id: 'states', name: 'Five states per widget', el: <WidgetStates /> },
  { id: 'cites', name: 'AI that cites', el: <AiCites /> },
  { id: 'decides', name: 'A person decides', el: <PersonDecides /> },
]

export default function PhoenixRules() {
  const [rule, setRule] = useState('states')
  return (
    <div className="demo">
      <ToggleButtonGroup aria-label="Three rules you can press" className="demo-toggles" selectionMode="single" disallowEmptySelection selectedKeys={[rule]}
        onSelectionChange={(k: Set<Key>) => { const v = [...k][0]; if (v) setRule(String(v)) }}>
        {rules.map((r) => <ToggleButton key={r.id} id={r.id} className="demo-toggle" aria-controls="phx-rule">{r.name}</ToggleButton>)}
      </ToggleButtonGroup>
      <div id="phx-rule" className="demo-panel">{rules.find((r) => r.id === rule)!.el}</div>
      <p className="demo-note">Mockups use sample data; names are fictional.</p>
    </div>
  )
}
