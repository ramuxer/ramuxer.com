import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { Quote } from '../components/ui'
import { AboutBlock, BigSection, CaseGrid, Expertise, Farm, Timeline, Wordmarks } from '../components/redesign'
import { cases, recentCases } from '../content'
import { useTitle } from '../components/useTitle'

const headline = ['Design', 'systems', 'are', 'decision', 'systems.']

export default function Home() {
  useTitle('Ramamoorthy Kumar · RK')
  return (
    <>
      <section className="hero-xl" aria-labelledby="hero-h">
        <div className="wrap">
          <h1 id="hero-h" aria-label={headline.join(' ')}>
            {headline.map((w, i) => (
              <Fragment key={w + i}>
                <span className="w" style={{ animationDelay: `${120 + i * 110}ms` }} aria-hidden="true">
                  {w}
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero-intro">
            I&rsquo;m a product design leader building decision systems for products, for AI, and for the teams that ship both. Right now I lead 8 designers at{' '}
            <strong>Sprinto</strong>, an AI-first compliance platform. Eighteen years in, I still build them myself.
          </p>
        </div>
      </section>

      <section id="work" className="work-zone" aria-labelledby="work-h">
        <div className="wrap">
          <h2 id="work-h" className="zone-label">
            Recent work
          </h2>
          <CaseGrid items={recentCases} />
          <h3 className="zone-label mt-16">More from Sprinto</h3>
          <CaseGrid items={cases} />
        </div>
      </section>

      <BigSection id="experience" title="Experience" aside={<Link className="text-link" to="/work/earlier">The earlier work in detail</Link>}>
        <Timeline />
        <Wordmarks />
      </BigSection>

      <BigSection id="expertise" title="Expertise">
        <Expertise />
      </BigSection>

      <section id="about" className="big" aria-labelledby="about-h">
        <div className="wrap">
          <AboutBlock />
        </div>
      </section>

      <BigSection
        id="lead"
        title="How I lead"
      >
        <div className="two-col">
          <p>
            Most design leaders can show an org model or a design system. To me they&rsquo;re the same argument at two altitudes. The team runs in three streams with
            different definitions of good, and each designer is levelled by the question they own: a solution, a workflow, a problem, then a business outcome.
          </p>
          <p>
            Before any significant work starts we answer three questions: what metric moves, what&rsquo;s the baseline today, and how will we measure it. If that sounds
            like your kind of team, <Link className="text-link" to="/lead">read how I lead</Link>.
          </p>
        </div>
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

      <BigSection id="notes" title="Field Notes" aside={<Link className="text-link" to="/notes">All Field Notes</Link>}>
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
          <li>
            <h3><Link to="/notes/institutional-memory">Using AI as institutional memory, not as a chat window</Link></h3>
            <span className="when">Aug 2026 · 5 min</span>
            <p>Four files, two rituals, and one sentence that stops proposals from being recorded as decisions.</p>
          </li>
        </ul>
      </BigSection>

      <BigSection id="farm" title="Off the clock">
        <Farm />
      </BigSection>
    </>
  )
}
