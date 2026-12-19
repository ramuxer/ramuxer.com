// Forge: one idea through six steps. Step with the arrow keys; each step shows what the prototype does there.
import { useState } from 'react'
import { Label, Radio, RadioGroup } from 'react-aria-components'
import { Label as Evidence } from '../ui'
import { forgeLoop, type ForgeStep } from './content'

function Step({ id }: { id: ForgeStep }) {
  switch (id) {
    case 'context':
      return <p>Access Review setup. Good ideas waited weeks for a picture; here the problem, the hypothesis and every direction tried sit in one experiment.</p>
    case 'hypothesis':
      return <p>“Users trust automatically generated review rules” — do they?</p>
    case 'build':
      return (
        <ul className="demo-drafts">
          <li><span><b>A · Guided Setup</b> Four steps, one thing at a time.</span><span>83% finished it · 6 sessions <Evidence kind="prototype" /></span></li>
          <li><span><b>B · AI-assisted Setup</b> Describe the review, edit what it generates. <span className="demo-tag ask">AI pick</span></span><span>100% finished it · 4 sessions <Evidence kind="prototype" /></span></li>
          <li><span><b>C · Single-page Setup</b> Everything visible at once.</span><span>Draft, not tested yet</span></li>
        </ul>
      )
    case 'simulate':
      return <p>Switch the conditions. Missing data for 12 people — now what? <span className="demo-tag">Viewing as Compliance Manager</span></p>
    case 'validate':
      return <p>Sessions come back as structured signals: quotes, observations, stakeholder notes and AI critique, each tied to a build.</p>
    case 'decide':
      return (
        <div className="demo-toggles">
          {['Proceed', 'Iterate', 'Reject', 'Park'].map((o) => <span key={o} className="demo-tag">{o}</span>)}
          <p className="demo-caption">Four options, one record. Why, evidence, risks, next step — saved to the Library.</p>
        </div>
      )
  }
}

export default function ForgeLoop() {
  const [step, setStep] = useState<ForgeStep>('context')
  const cur = forgeLoop.find((s) => s.id === step)!
  return (
    <div className="demo">
      <RadioGroup value={step} onChange={(v) => setStep(v as ForgeStep)} orientation="horizontal">
        <Label className="demo-label">Step through the loop (arrow keys)</Label>
        <div className="demo-step-row">
          {forgeLoop.map((s, n) => (
            <Radio key={s.id} value={s.id} className="demo-step"><span className="demo-step-n">{n + 1}</span> {s.name}</Radio>
          ))}
        </div>
      </RadioGroup>
      <div className="demo-screen" aria-live="polite">
        <p className="demo-card-title">{cur.name} · {cur.q}</p>
        <Step id={step} />
      </div>
      <p className="demo-note">Recorded from the working prototype. The Access Review experiment inside it runs on example data.</p>
    </div>
  )
}
