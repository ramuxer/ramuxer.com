// One page per company before Sprinto. Content lives in src/companies.tsx.
import { Link } from 'react-router-dom'
import { Label } from '../components/ui'
import { Shot } from '../components/redesign'
import { companies, type Company as C } from '../companies'
import { useTitle } from '../components/useTitle'

export default function Company({ c }: { c: C }) {
  useTitle(`${c.name} · RK`)
  const i = companies.findIndex((x) => x.slug === c.slug)
  const prev = i === 0 ? { to: '/work/sprinto', name: 'Sprinto' } : { to: `/work/${companies[i - 1].slug}`, name: companies[i - 1].name }
  const next = companies[i + 1] ? { to: `/work/${companies[i + 1].slug}`, name: companies[i + 1].name } : { to: '/work', name: 'All work' }
  return (
    <>
      <div className="page-head co-head" style={{ ['--case' as string]: c.colour }}>
        <div className="wrap">
          <Link className="crumb" to="/work/earlier">← Before Sprinto</Link>
          <p className="eyebrow mt-3.5">{c.name} · {c.when}</p>
          <h1>{c.headline}</h1>
          <p className="lede">{c.lede}</p>
          <dl className="co-meta">
            <div><dt>Role</dt><dd>{c.role}</dd></div>
            <div><dt>When</dt><dd>{c.when}</dd></div>
            <div><dt>Company</dt><dd>{c.domain}</dd></div>
          </dl>
        </div>
      </div>

      {c.stats.length > 0 && (
        <section aria-label="Numbers" className="co-section">
          <div className="wrap">
            <dl className="proof-grid co-stats">
              {c.stats.map((s) => (
                <div key={s.num + s.what}>
                  <dt>{s.num}</dt>
                  <dd>{s.what} <Label kind={s.label} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section aria-label="What I owned and shipped" className="co-section">
        <div className="wrap">
          <div className="bench two">
            <div className="bench-item"><span className="eyebrow">What I owned</span><ul>{c.owned.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className="bench-item"><span className="eyebrow">What shipped</span><ul>{c.shipped.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section aria-label="The work" className="co-section">
        <div className="wrap">
          <nav className="co-toc" aria-label="On this page">
            {c.projects.map((p) => <a key={p.id} href={`#${p.id}`}>{p.title}</a>)}
          </nav>
          {c.projects.map((p, n) => (
            <article key={p.id} id={p.id} className="co-project" aria-labelledby={`${p.id}-h`}>
              <div className="co-copy">
                <p className="co-n">{String(n + 1).padStart(2, '0')}</p>
                <h2 id={`${p.id}-h`}>{p.title}</h2>
                {p.body.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}
                {p.points && <ul className="co-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
              {(p.viz || p.shot || p.img) && (
                <div className="co-visual">
                  {p.viz}
                  {p.img ? <img className="co-img" src={p.img} alt={p.shot ?? ''} loading="lazy" /> : p.shot && <Shot>{p.shot}</Shot>}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section aria-label="What I took from it" className="co-section">
        <div className="wrap">
          <blockquote className="co-lesson">{c.lesson}</blockquote>
          {c.quote && (
            <blockquote className="q co-quote"><p>{c.quote.text}</p><cite><b>{c.quote.name}</b>{c.quote.role}</cite></blockquote>
          )}
        </div>
      </section>

      <section aria-label="More work">
        <div className="wrap">
          <nav className="pager" aria-label="More work">
            <Link className="prev" to={prev.to}><span>← Previous</span><b>{prev.name}</b></Link>
            <Link className="next" to={next.to}><span>Next →</span><b>{next.name}</b></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
