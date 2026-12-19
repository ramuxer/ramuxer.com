// An agent run, state by state. The person steps through it with the arrow keys; nothing autoplays.
import { useState } from 'react'
import { Label, Radio, RadioGroup } from 'react-aria-components'
import { aiStates, type AiStateId } from './content'

const exceptions = ['Exception 1', 'Exception 2']

function Panel({ state }: { state: AiStateId }) {
  const i = aiStates.findIndex((s) => s.id === state)
  const at = (id: AiStateId) => i >= aiStates.findIndex((s) => s.id === id)
  return (
    <div className="demo-screen" data-state={state}>
      <p className="demo-msg demo-you">Decide both pending exceptions.</p>
      {at('reading') && <p className="demo-msg demo-ai"><span className="demo-tag">Read</span> control records, 2 matched</p>}
      {at('drafting') && (
        <ul className="demo-drafts">
          {exceptions.map((e, n) => (
            <li key={e}>
              <b>{e}</b>
              <span className="demo-draft">
                {state === 'unknown' && n === 1 ? (
                  <span className="demo-tag warn">Couldn’t check</span>
                ) : state === 'done' ? (
                  <span className="demo-tag ok">{n === 0 ? 'Approved · reason recorded' : 'Rejected · reason recorded'}</span>
                ) : state === 'decide' ? (
                  <span className="demo-tag ask">Waiting for you</span>
                ) : (
                  <span className="demo-tag">Draft</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
      {state === 'decide' && <p className="demo-msg demo-ai">Paused. Answer each decision and say why.</p>}
      {state === 'unknown' && <p className="demo-msg demo-ai">One source couldn’t be read. It isn’t counted as passing or failing.</p>}
    </div>
  )
}

export default function AiStateDemo() {
  const [state, setState] = useState<AiStateId>('ask')
  const current = aiStates.find((s) => s.id === state)!
  return (
    <div className="demo demo-ai-states">
      <RadioGroup className="demo-steps" value={state} onChange={(v) => setState(v as AiStateId)} orientation="horizontal">
        <Label className="demo-label">Step through the run (arrow keys)</Label>
        <div className="demo-step-row">
          {aiStates.map((s, n) => (
            <Radio key={s.id} value={s.id} className="demo-step">
              <span className="demo-step-n">{n + 1}</span> {s.name}
            </Radio>
          ))}
        </div>
      </RadioGroup>
      <Panel state={state} />
      <p className="demo-caption" aria-live="polite">
        <b>{current.name}.</b> {current.line}
      </p>
    </div>
  )
}
