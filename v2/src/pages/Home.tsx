import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Label, Quote } from '../components/ui'
import { AboutBlock, BigSection, CaseGrid, Timeline, Wordmarks } from '../components/redesign'
import { BOOK_CALL, RESUME_PDF } from '../components/HeaderControls'
import { cases, principles, recentCases, sprintoMetrics, type Case } from '../content'
import { CareerCards } from '../components/home/CareerCards'
import { useTitle } from '../components/useTitle'
import { LazyAiStates, LazyTokens } from '../components/demos'

// 2026-12 refresh, hero angle A (approved by RK 2026-12-19). Plan: project files portfolio-refresh/02-refresh-plan.md.
const headline = ['I', 'design', 'AI', 'products', 'people', 'trust,', 'and', 'build', 'them', 'myself.']


// Selected work: shipped and measured work first, then Phoenix (built alone, prototype figures).
const byPath = (to: string) => [...cases, ...recentCases].find((c) => c.to === to)!
const selected: Case[] = [
  { ...byPath('/work/sprintox'), wide: true },
  { ...byPath('/work/ask-ai'), wide: false },
  { ...byPath('/work/design-system'), wide: false },
  { ...byPath('/work/phoenix'), wide: true },
]

export default function Home() {
  useTitle('Ramamoorthy Kumar · RK')
  return (
    <>
      <section className="hero-xl hero-a" aria-labelledby="hero-h">
        <div className="wrap">
          <p className="hero-eyebrow">Ramamoorthy Kumar (RK) · Product design leader</p>
          <h1 id="hero-h" aria-label={headline.join(' ')}>
            {headline.map((w, i) => (
              <Fragment key={w + i}>
                <span className="w" style={{ animationDelay: `${120 + i * 70}ms` }} aria-hidden="true">
                  {w}
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero-intro">
            Product design leader for complex B2B and AI-native SaaS, now at <strong>Sprinto</strong>. I set direction, lead the team, and still prototype in real code.
          </p>
          <div className="hero-ctas">
            <a className="btn" href={BOOK_CALL} target="_blank" rel="noopener">
              Book a 30-minute call
            </a>
            {RESUME_PDF && (
              <a className="btn ghost" href={RESUME_PDF} download>
                Download résumé (PDF)
              </a>
            )}
          </div>
          <CareerCards />
        </div>
      </section>

      <section id="work" className="big" aria-labelledby="work-h">
        <div className="wrap">
          <div className="big-head">
            <h2 id="work-h">My current work</h2>
            <div className="big-aside">
              <Link className="text-link" to="/work/sprinto">Everything from Sprinto</Link>
            </div>
          </div>
          <p className="current-intro">
            Principal Product Designer at <strong>Sprinto</strong>, an AI-first compliance platform, since August 2024. I lead 8 designers across three streams: new
            products and AI, core product, and simplification. Here&rsquo;s what that has added up to so far.
          </p>
          <dl className="proof-grid current-grid">
            {sprintoMetrics.map((r) => (
              <div key={r.num + r.what}>
                <dt>{r.num}</dt>
                <dd>
                  {r.what} <Label kind={r.label} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="proof-legend">
            Every number on this site is labelled by how it was verified: Shipped is live in the product, Measured is tracked against a baseline, Prototype is
            measured in a working prototype, not production.
          </p>
          <h3 className="zone-label mt-16">Selected case studies</h3>
          <CaseGrid items={selected} />
          <p className="work-more">
            Also: <Link className="text-link" to="/work/neogrid">NeoGrid, the kit under Phoenix</Link> ·{' '}
            <Link className="text-link" to="/work/forge">Forge</Link> and <Link className="text-link" to="/work/orbit">Orbit</Link>, two proposals I built for Sprinto ·{' '}
            <Link className="text-link" to="/work/earlier">Earlier work at Chargebee, Yubi and Birdeye</Link> · <Link className="text-link" to="/work">All work</Link>
          </p>
        </div>
      </section>

      <BigSection id="principles" title="How I design systems and AI">
        <div className="expertise">
          {principles.map((p) => (
            <div key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </BigSection>

      <BigSection id="try" title="Try it">
        <div className="demos">
          <figure>
            <figcaption>
              <b>An agent run, state by state.</b> Step through what a person sees while the AI reads, drafts, waits for a decision or can&rsquo;t check.
            </figcaption>
            <LazyAiStates />
          </figure>
          <figure>
            <figcaption>
              <b>One component, three token switches.</b> Change theme, density and radius. The component code doesn&rsquo;t change; only the tokens do.
            </figcaption>
            <LazyTokens />
          </figure>
        </div>
      </BigSection>

      <section id="about" className="big" aria-labelledby="about-h">
        <div className="wrap">
          <AboutBlock />
        </div>
      </section>

      <BigSection id="experience" title="Experience" aside={<Link className="text-link" to="/lead">How I lead</Link>}>
        <Timeline />
        <Wordmarks />
      </BigSection>

      <BigSection id="said" title="What people say">
        <div className="quotes">
          <Quote
            text="An exceptional design leader who brings together strong creative vision, user empathy, and a deep understanding of how design drives business outcomes."
            name="Goutham Joshi"
            role="Managed RK at Sprouts.ai"
          />
          <Quote text="He enabled me to move from IC work to leading pods. That space to grow was created by him." name="Utkarsh Bhandari" role="Designer on RK's team at Sprinto" />
          <Quote text="The most skilled yet most humble designer I have known since 2017." name="Prashant Kothari Jain" role="First PM hire at Chargebee" />
        </div>
      </BigSection>

      <BigSection id="notes" title="Writing" aside={<Link className="text-link" to="/notes">All writing</Link>}>
        <ul className="notes">
          <li>
            <h3><Link to="/notes/ai-ux-behaviour">AI UX is a behavior specification, not a visual style</Link></h3>
            <span className="when">Aug 2026 · 8 min</span>
            <p>Nine stages of an agentic action, five automation classes, and the four stages after execution where trust is decided.</p>
          </li>
          <li>
            <h3><Link to="/notes/jurisdictional">Most design system arguments are jurisdictional</Link></h3>
            <span className="when">Aug 2026 · 6 min</span>
            <p>Why the button-colour meeting never ends, and the five-item order that settles it in ninety seconds.</p>
          </li>
        </ul>
      </BigSection>
    </>
  )
}
