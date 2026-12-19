// Sections for the 2026-11 redesign: colour case cards, experience timeline, wordmark strip, expertise grid,
// about block and the farm. Styles live under "Redesign 2026-11" in index.css.
import { useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { companies, experience, expertise, type Case } from '../content'
import { Label } from './ui'

export function Shot({ children, ratio = '16 / 10' }: { children: string; ratio?: string }) {
  return (
    <div className="shot" style={{ aspectRatio: ratio }} role="img" aria-label={`Screenshot to come: ${children}`}>
      <span>Screenshot to come · {children}</span>
    </div>
  )
}

export function CaseCard({ c }: { c: Case }) {
  return (
    <Link to={c.to} className={c.wide ? 'case wide' : 'case'} style={{ '--case': c.colour } as CSSProperties}>
      <div className="case-copy">
        <p className="case-kicker">{c.kicker}</p>
        <h3>{c.title}</h3>
        <p className="case-proof">{c.proof}</p>
        <dl className="case-stats">
          {c.stats.map((s) => (
            <div key={s.num + s.what}>
              <dt>{s.num}</dt>
              <dd>
                {s.what} <Label kind={s.label} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="case-miss">
          <b>Not yet</b> {c.miss}
        </p>
        <span className="case-go">Read the case study</span>
      </div>
      <div className="case-media">
        {c.img ? <img className="case-shot" src={c.img} alt="" loading="lazy" /> : <Shot>{c.shot}</Shot>}
      </div>
    </Link>
  )
}

export function CaseGrid({ items }: { items: Case[] }) {
  return (
    <div className="cases">
      {items.map((c) => (
        <CaseCard c={c} key={c.to} />
      ))}
    </div>
  )
}

export function BigSection({ id, title, children, aside }: { id: string; title: ReactNode; children: ReactNode; aside?: ReactNode }) {
  return (
    <section id={id} className="big" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="big-head">
          <h2 id={`${id}-h`}>{title}</h2>
          {aside && <div className="big-aside">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Timeline() {
  return (
    <ol className="timeline">
      {experience.map((r) => (
        <li key={r.company}>
          <span className="tl-years">{r.years}</span>
          <h3>{r.to ? <Link to={r.to}>{r.company}</Link> : r.company}</h3>
          <p className="tl-role">{r.role}</p>
          <p className="tl-sum">{r.summary}</p>
        </li>
      ))}
    </ol>
  )
}

// Logo files live in v2/public/logos/. They're shown in one monotone shade via CSS;
// a company without a file falls back to its name.
function CompanyLogo({ name, file }: { name: string; file: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="wm-text">{name}</span>
  return <img className="wm-logo" src={`/logos/${file}`} alt={name} onError={() => setFailed(true)} />
}

export function Wordmarks() {
  return (
    <ul className="wordmarks" aria-label="Companies I've designed for">
      {companies.map((c) => (
        <li key={c.name}>
          <CompanyLogo name={c.name} file={c.file} />
        </li>
      ))}
    </ul>
  )
}

export function Expertise() {
  return (
    <div className="expertise">
      {expertise.map((e) => (
        <div key={e.title}>
          <h3>{e.title}</h3>
          <p>{e.text}</p>
        </div>
      ))}
    </div>
  )
}

export function AboutBlock() {
  return (
    <div className="about-block">
      <img
        className="portrait"
        src="/portrait-rk.webp"
        width={920}
        height={1152}
        loading="lazy"
        alt="Black-and-white portrait of RK in a white shirt, seated at a white table, a white brushstroke painted across his eyes"
      />
      <div className="about-copy">
        <h2 id="about-h">About and leadership</h2>
        <p>
          I lead product design for complex B2B systems, where trust and operational depth matter more than polish. At Sprinto, an AI-first compliance platform, I run
          the design team in three streams: new products and AI, core product, and simplification. Each designer is levelled by the question they own: a solution, a
          workflow, a problem, then a business outcome.
        </p>
        <p>
          Before Sprinto, I built design functions and design systems from zero at Sprouts.ai and Yubi, was the sole designer on Appointments at Birdeye, and joined
          Chargebee as employee #43. 20+ years in, Fine Arts trained and self-taught in software, I still build: prototypes in real code, design systems you can run,
          and AI that knows the rules.
        </p>
        <p>
          <Link className="text-link" to="/lead">
            How I lead
          </Link>{' '}
          ·{' '}
          <Link className="text-link" to="/about">
            More about me and the résumé
          </Link>
        </p>
      </div>
    </div>
  )
}

const farmMoments = [
  { title: 'The residents', text: 'Harley, Selvi, Selina and Raja, plus parrots and fish. Most of the farm’s posts are about them.', shot: 'one of the pets' },
  { title: 'Growing things', text: 'Fields and plants that run on seasons, not sprints. Nothing ships early.', shot: 'the fields or a harvest' },
  { title: 'Festivals', text: 'Diwali on the farm, lamps and all.', shot: 'Diwali at the farm' },
]

export function Farm() {
  return (
    <div className="farm">
      <div className="farm-intro">
        <p className="farm-quote">&ldquo;Where nature whispers secrets, we turn animal love into magic.&rdquo;</p>
        <p>
          Away from screens, I&rsquo;m at <strong>Mathapoo Farm</strong>, with its animals, its fields and its very patient feedback loops. A farm is the most honest
          system I know: you can&rsquo;t fake a harvest, and every shortcut shows up a season later.
        </p>
        <div className="farm-links">
          <a className="pill" href="https://www.instagram.com/mathapoofarm/" target="_blank" rel="noopener">
            Follow @mathapoofarm
          </a>
          <a className="pill ghost" href="https://www.youtube.com/@mathapoofarm" target="_blank" rel="noopener">
            Watch on YouTube
          </a>
        </div>
      </div>
      <ul className="farm-grid">
        {farmMoments.map((m) => (
          <li key={m.title}>
            <Shot ratio="4 / 5">{`photo from @mathapoofarm: ${m.shot}`}</Shot>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
