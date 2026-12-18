// Concept sketches for case studies that have no screenshots yet.
// Each one is drawn from facts already on its page and is captioned as a sketch, not a product screenshot.
// Built from HTML and tokens so they follow light and dark mode. Styles: "Concept sketches" in index.css.
import type { ReactNode } from 'react'

function Chip({ children, tone }: { children: ReactNode; tone?: 'accent' | 'ok' | 'info' | 'warn' }) {
  return <span className={tone ? `cx-chip ${tone}` : 'cx-chip'}>{children}</span>
}

function Line({ w = 100, strong }: { w?: number; strong?: boolean }) {
  return <i className={strong ? 'cx-line strong' : 'cx-line'} style={{ width: `${w}%` }} />
}

// Flagship: the planning board, one column per stream, each with its brief.
export function StreamsBoard() {
  const streams = [
    { name: 'Core product', mandate: 'Customer-facing workflows, adoption, friction', bar: 'L2, moving to L3', must: 'One customer conversation a month, led' },
    { name: 'New products and AI', mandate: 'SprintoX, AI-first products, AI governance', bar: 'L3 and L4 for seniors', must: 'Seniors multiply others' },
    { name: 'Simplification', mandate: 'Navigation, IA, UX debt', bar: 'Ship visibly, ship fast', must: 'Owned directly by me' },
  ]
  return (
    <div className="cx cx-board">
      {streams.map((s) => (
        <div className="cx-col" key={s.name}>
          <div className="cx-col-head">
            <b>{s.name}</b>
            <Chip>{s.bar}</Chip>
          </div>
          <div className="cx-card brief">
            <small>Brief · mandate</small>
            <p>{s.mandate}</p>
          </div>
          <div className="cx-card">
            <small>Non-negotiable</small>
            <p>{s.must}</p>
          </div>
          <div className="cx-card accent">
            <small>What we get back from leadership</small>
            <Line w={90} />
            <Line w={70} />
          </div>
          <div className="cx-card ghost">
            <small>Four-week plan</small>
            <Line w={80} />
            <Line w={55} />
          </div>
        </div>
      ))}
    </div>
  )
}

const phases = ['Gap analysis', 'Integrations', 'Setup', 'Fix external gaps', 'Fix internal gaps', 'Audit prep', 'Auditor queries']

// SprintoX: the setup flow, the system working through the journey phases.
export function SprintoxSetup() {
  return (
    <div className="cx cx-split">
      <ol className="cx-steps">
        {phases.map((p, i) => (
          <li key={p} className={i < 2 ? 'done' : i === 2 ? 'now' : ''}>
            <span>{p}</span>
          </li>
        ))}
      </ol>
      <div className="cx-main">
        <small className="cx-eyebrow">Setup · people, tech, process</small>
        <h4>The system is setting this up for you</h4>
        <div className="cx-row">
          <Chip tone="ok">Done by the system</Chip>
          <span>Policies, risks and controls chosen from your org setup</span>
        </div>
        <div className="cx-row">
          <Chip tone="info">Running in the background</Chip>
          <span>Integrations discovered and connected</span>
        </div>
        <div className="cx-row">
          <Chip tone="warn">Needs you</Chip>
          <span>Confirm how your team handles one process</span>
        </div>
        <div className="cx-actions">
          <button type="button" tabIndex={-1}>Review what it did</button>
          <button type="button" tabIndex={-1} className="primary">Confirm</button>
        </div>
      </div>
    </div>
  )
}

// SprintoX: a living compliance state, not a to-do list.
export function ComplianceState() {
  const rows: [string, string, 'ok' | 'info' | 'warn'][] = [
    ['Policies', 'Ready', 'ok'],
    ['Integrations', 'Monitoring in the background', 'info'],
    ['External gaps', 'Being fixed by the system', 'info'],
    ['Internal gaps', 'Needs you', 'warn'],
    ['Audit evidence', 'Reviewed before the audit', 'ok'],
  ]
  return (
    <div className="cx">
      <div className="cx-state-head">
        <div>
          <small className="cx-eyebrow">Compliance state · now</small>
          <h4>How audit-ready am I right now?</h4>
        </div>
        <div className="cx-meter" aria-hidden="true">
          <i className="ok" style={{ width: '58%' }} />
          <i className="info" style={{ width: '27%' }} />
          <i className="warn" style={{ width: '15%' }} />
        </div>
      </div>
      <ul className="cx-list">
        {rows.map(([a, b, t]) => (
          <li key={a}>
            <b>{a}</b>
            <Chip tone={t}>{b}</Chip>
          </li>
        ))}
      </ul>
      <p className="cx-foot">What the system did today · plain-language trail →</p>
    </div>
  )
}

// SprintoX: an AI suggestion you can review: reason, confidence, steer, refine, trail.
export function ReviewableAi() {
  return (
    <div className="cx cx-center">
      <div className="cx-panel">
        <div className="cx-row top">
          <small className="cx-eyebrow">Suggested by the agent</small>
          <Chip tone="warn">Medium confidence</Chip>
        </div>
        <h4>Map this control to your access review process</h4>
        <div className="cx-why">
          <small>Why</small>
          <Line w={95} />
          <Line w={75} />
        </div>
        <div className="cx-actions">
          <button type="button" tabIndex={-1}>Steer</button>
          <button type="button" tabIndex={-1}>Refine</button>
          <button type="button" tabIndex={-1}>Override</button>
          <button type="button" tabIndex={-1} className="primary">Accept</button>
        </div>
        <p className="cx-foot">Audit trail: what it read, what it changed, and who approved it</p>
      </div>
    </div>
  )
}

function Drawer({ record, actions }: { record: string; actions: string[] }) {
  return (
    <div className="cx-drawer">
      <div className="cx-row top">
        <b>Ask AI</b>
        <Chip>{record}</Chip>
      </div>
      <small className="cx-eyebrow">What I can do here</small>
      <ul className="cx-acts">
        {actions.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
      <div className="cx-input">Or ask about this {record.toLowerCase()}…</div>
    </div>
  )
}

const vendorActions = ['Summarise this vendor’s risk', 'Show what’s due for review', 'Draft a review request', 'Explain a finding']

// Ask AI: the drawer on a record page.
export function AskAiRecord() {
  return (
    <div className="cx cx-page">
      <div className="cx-record">
        <small className="cx-eyebrow">Vendors · record</small>
        <h4>Example vendor</h4>
        <div className="cx-tabs">
          <span className="on">Overview</span>
          <span>Risks</span>
          <span>Documents</span>
        </div>
        <Line w={90} strong />
        <Line w={70} />
        <Line w={80} />
        <Line w={60} />
      </div>
      <Drawer record="Vendor" actions={vendorActions} />
    </div>
  )
}

// Ask AI: what the drawer offers before you type.
export function AskAiActions() {
  return (
    <div className="cx cx-center">
      <Drawer record="Vendor" actions={vendorActions} />
    </div>
  )
}

// Ask AI: one component, two record types.
export function AskAiTwoRecords() {
  return (
    <div className="cx cx-two">
      <Drawer record="Staff" actions={['Show this person’s open tasks', 'Check training status', 'Draft a reminder']} />
      <Drawer record="Risk" actions={['Explain this risk', 'Suggest a treatment', 'Show linked controls']} />
    </div>
  )
}

// Design system: the People area, seven tabs and stacked drawers, then three tabs and one modal.
export function PeopleBeforeAfter() {
  return (
    <div className="cx cx-two">
      <div className="cx-ba">
        <small className="cx-eyebrow">Before</small>
        <div className="cx-tabs many">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={i === 0 ? 'on' : ''}>
              <Line w={100} />
            </span>
          ))}
        </div>
        <div className="cx-stack" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="cx-foot">7 tabs · drawers on drawers · row by row</p>
      </div>
      <div className="cx-ba after">
        <small className="cx-eyebrow">After</small>
        <div className="cx-tabs">
          <span className="on">
            <Line w={100} />
          </span>
          <span>
            <Line w={100} />
          </span>
          <span>
            <Line w={100} />
          </span>
        </div>
        <div className="cx-table">
          <div className="cx-bulk">
            <Chip tone="accent">Bulk actions</Chip>
          </div>
          {[0, 1, 2, 3].map((r) => (
            <div className="cx-tr" key={r}>
              <i className="cx-check" />
              <Line w={40} strong />
              <Line w={25} />
            </div>
          ))}
        </div>
        <p className="cx-foot">3 tabs · one template modal · monitors in member detail</p>
      </div>
    </div>
  )
}

// Design org: Builder OS, from a request to a merged change.
export function BuilderOsFlow() {
  const steps = [
    ['Request', 'A designer or PM spots a small fix'],
    ['GitHub agent', 'Copy, typography, mappings, regressions'],
    ['Real components', 'The design system inside the coding tool'],
    ['Review', 'An engineer checks the change'],
    ['Merged', 'Shipped without an engineer’s sprint time'],
  ]
  return (
    <div className="cx cx-flow">
      {steps.map(([a, b], i) => (
        <div className={i === steps.length - 1 ? 'cx-node end' : 'cx-node'} key={a}>
          <small>{String(i + 1).padStart(2, '0')}</small>
          <b>{a}</b>
          <p>{b}</p>
        </div>
      ))}
    </div>
  )
}

// Design org: one small fix, as a pull request.
export function BuilderOsFix() {
  return (
    <div className="cx cx-center">
      <div className="cx-panel">
        <div className="cx-row top">
          <b>Fix button label copy on the settings page</b>
          <Chip tone="ok">Merged</Chip>
        </div>
        <small className="cx-eyebrow">Opened by a designer · built with the GitHub agent</small>
        <pre className="cx-diff">
          <span className="del">- label: "Submit"</span>
          <span className="add">+ label: "Save changes"</span>
        </pre>
        <ul className="cx-list compact">
          <li>
            <b>Uses design-system button</b>
            <Chip tone="ok">Passed</Chip>
          </li>
          <li>
            <b>Visual check</b>
            <Chip tone="ok">Passed</Chip>
          </li>
          <li>
            <b>Engineer review</b>
            <Chip tone="ok">Approved</Chip>
          </li>
        </ul>
      </div>
    </div>
  )
}
