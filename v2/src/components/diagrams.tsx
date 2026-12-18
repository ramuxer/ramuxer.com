import { Label } from './ui'
import type { Evidence } from '../data'

const layers: { tag: string; name: string; text: string; status: Evidence }[] = [
  { tag: 'The promise', name: 'Sprinto Brand', text: 'The Product Design Constitution: fourteen sections that turn brand into product law, with a written order for settling conflicts.', status: 'progress' },
  { tag: 'The material', name: 'NeoGrid', text: 'Tokens, components and accessibility contracts. The shipped foundation.', status: 'shipped' },
  { tag: 'The work', name: 'RedPill', text: 'Patterns for agentic work, with a trust model as a required field.', status: 'progress' },
  { tag: 'The lab', name: 'Forge', text: 'Where ideas get tested safely. Four promotion gates, and the default at each one is no.', status: 'target' },
]

export function Stack({ short }: { short?: boolean }) {
  return (
    <div>
      <div className="stack" role="list" aria-label="The design stack, top to bottom">
        {layers.map((l) => (
          <div className="layer" role="listitem" key={l.name}>
            <span className="tag">{l.tag}</span>
            <div>
              <h3>
                {l.name} {!short && <Label kind={l.status} />}
              </h3>
              {!short && <p>{l.text}</p>}
            </div>
          </div>
        ))}
      </div>
      <p className="rule-note">A lower layer may specialise a higher one, but never silently contradict it.</p>
    </div>
  )
}

export function Streams() {
  return (
    <div className="streams">
      <div className="stream"><span>New products and AI</span><span>Bets that need room to fail</span></div>
      <div className="stream"><span>Core product</span><span>Customer commitments</span></div>
      <div className="stream"><span>Simplification and design systems</span><span>Trust, rebuilt in small wins</span></div>
    </div>
  )
}

export function Ladder() {
  return (
    <div className="ladder" role="list" aria-label="Ownership ladder">
      <div className="rung" role="listitem"><b>L1</b>A solution</div>
      <div className="rung" role="listitem"><b>L2</b>A workflow</div>
      <div className="rung" role="listitem"><b>L3</b>A problem</div>
      <div className="rung" role="listitem"><b>L4</b>A business outcome</div>
    </div>
  )
}
