// Everything from Sprinto in one place: role, numbers, every case study and the writing that came out of it.
import { Link } from 'react-router-dom'
import { Label } from '../components/ui'
import { BigSection, CaseGrid } from '../components/redesign'
import { cases, recentCases, sprintoMetrics, type Case } from '../content'
import { useTitle } from '../components/useTitle'
import { BOOK_CALL } from '../components/HeaderControls'

const all = [...cases, ...recentCases]
const pick = (...paths: string[]): Case[] => paths.map((to, i) => ({ ...all.find((c) => c.to === to)!, wide: i === 0 && paths.length % 2 === 1 }))

const groups: { id: string; title: string; intro: string; items: Case[] }[] = [
  { id: 'shipped', title: 'Shipped in the product', intro: 'Live with customers, with production numbers.', items: pick('/work/sprintox', '/work/ask-ai', '/work/design-system') },
  { id: 'team', title: 'Building the team', intro: 'How the design org runs: streams, a ladder, and a system that holds both.', items: pick('/work/three-streams-and-a-stack', '/work/design-org') },
  {
    id: 'prototypes',
    title: 'Prototypes and proposals',
    intro: 'Built end to end, mostly by me. Figures come from the prototype programme, not production.',
    items: pick('/work/phoenix', '/work/neogrid', '/work/forge', '/work/orbit'),
  },
]

const writing = [
  { to: '/notes/ai-ux-behaviour', title: 'AI UX is a behavior specification, not a visual style', when: 'Aug 2026 · 8 min', text: 'Nine stages of an agentic action, five automation classes, and the four stages after execution where trust is decided.' },
  { to: '/notes/jurisdictional', title: 'Most design system arguments are jurisdictional', when: 'Aug 2026 · 6 min', text: 'Why the button-colour meeting never ends, and the five-item order that settles it in ninety seconds.' },
  { to: '/notes/institutional-memory', title: 'Using AI as institutional memory, not as a chat window', when: 'Aug 2026 · 5 min', text: 'Four files, two rituals, and one sentence that stops proposals from being recorded as decisions.' },
  { to: '/notes/promotion', title: 'Promotion, not proliferation', when: 'Aug 2026 · 5 min', text: 'Why the rejects are the content, and how an internal design studio quietly builds a second design system.' },
]

export default function Sprinto() {
  useTitle('Sprinto · RK')
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/work">← Work</Link>
          <p className="eyebrow mt-3.5">Aug 2024 – now · Principal Product Designer · 8 designers</p>
          <h1>Sprinto</h1>
          <p className="lede">
            An AI-first compliance platform. I lead product design across three streams, new products and AI, core product, and simplification, and I still build:
            the design system, the AI patterns and the prototypes the team argues with.
          </p>
          <div className="hero-ctas">
            <a className="btn" href={BOOK_CALL} target="_blank" rel="noopener">Book a 30-minute call</a>
            <Link className="btn ghost" to="/work/three-streams-and-a-stack">Start with the flagship</Link>
          </div>
        </div>
      </div>

      <section aria-labelledby="numbers-h" className="big">
        <div className="wrap">
          <h2 id="numbers-h" className="zone-label">What it has added up to so far</h2>
          <dl className="proof-grid current-grid">
            {sprintoMetrics.map((r) => (
              <div key={r.num + r.what}>
                <dt>{r.num}</dt>
                <dd>{r.what} <Label kind={r.label} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {groups.map((g) => (
        <BigSection key={g.id} id={g.id} title={g.title} aside={<span className="text-muted">{g.intro}</span>}>
          <CaseGrid items={g.items} />
        </BigSection>
      ))}

      <BigSection id="writing" title="Writing from this work" aside={<Link className="text-link" to="/notes">All writing</Link>}>
        <ul className="notes">
          {writing.map((n) => (
            <li key={n.to}>
              <h3><Link to={n.to}>{n.title}</Link></h3>
              <span className="when">{n.when}</span>
              <p>{n.text}</p>
            </li>
          ))}
        </ul>
      </BigSection>

      <section aria-label="More work">
        <div className="wrap">
          <nav className="pager" aria-label="More work">
            <Link className="prev" to="/work"><span>← Back to</span><b>All work</b></Link>
            <Link className="next" to="/work/sprouts"><span>Before Sprinto →</span><b>Sprouts.ai</b></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
