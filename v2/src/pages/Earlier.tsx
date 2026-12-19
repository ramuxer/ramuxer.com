// Before Sprinto: an index of the company pages (content in src/companies.tsx).
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Label } from '../components/ui'
import { companies } from '../companies'
import { useTitle } from '../components/useTitle'

export default function Earlier() {
  useTitle('Before Sprinto · RK')
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/work">← Work</Link>
          <p className="eyebrow mt-3.5">Earlier work · 2008–2024</p>
          <h1>Before Sprinto</h1>
          <p className="lede">Five companies and a few agencies. Billing, lending, payments, reputation and GTM. In almost every one, the first thing I built was a design system, and the second was the team to run it.</p>
        </div>
      </div>
      <section aria-label="Companies">
        <div className="wrap">
          <div className="cases">
            {companies.map((c) => (
              <Link key={c.slug} to={`/work/${c.slug}`} className="case" style={{ '--case': c.colour } as CSSProperties}>
                <div className="case-copy">
                  <p className="case-kicker">{c.name} · {c.when} · {c.role}</p>
                  <h3>{c.headline}</h3>
                  <p className="case-proof">{c.lede}</p>
                  {c.stats.length > 0 && (
                    <dl className="case-stats">
                      {c.stats.slice(0, 2).map((s) => (
                        <div key={s.num + s.what}>
                          <dt>{s.num}</dt>
                          <dd>{s.what} <Label kind={s.label} /></dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <span className="case-go">Read about {c.name.split(' ')[0]}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section aria-label="More work">
        <div className="wrap">
          <nav className="pager" aria-label="More work">
            <Link className="prev" to="/work/sprinto"><span>← Now</span><b>Sprinto</b></Link>
            <Link className="next" to="/work"><span>Back to</span><b>All work</b></Link>
          </nav>
        </div>
      </section>
    </>
  )
}
