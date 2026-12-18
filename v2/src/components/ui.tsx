import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { evidenceText, hotStages, lifecycle, type Evidence, type Receipt, type Study } from '../data'

export function Label({ kind }: { kind: Evidence }) {
  return <span className={`label l-${kind}`}>{evidenceText[kind][0]}</span>
}

export function Legend({ kinds = ['shipped', 'measured', 'progress', 'target'] }: { kinds?: Evidence[] }) {
  return (
    <div className="legend" aria-label="Label key">
      {kinds.map((k) => (
        <span className="item" key={k}>
          <Label kind={k} /> {evidenceText[k][1]}
        </span>
      ))}
    </div>
  )
}

export function Ledger({ rows, compact }: { rows: Receipt[]; compact?: boolean }) {
  return (
    <div className={compact ? 'ledger compact' : 'ledger'}>
      {rows.map((r) => (
        <div className="row" key={r.num + r.what}>
          <div className="num">{r.num}</div>
          <div className="what">
            <b>{r.what}</b>
            {r.small && <small>{r.small}</small>}
          </div>
          <Label kind={r.label} />
        </div>
      ))}
    </div>
  )
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h2 id={`${id}-h`}>{title}</h2>
          <div>{intro}</div>
        </div>
        {children}
      </div>
    </section>
  )
}

export function PageHead({ crumb, eyebrow, title, lede }: { crumb: [string, string]; eyebrow: string; title: string; lede: string }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <Link className="crumb" to={crumb[1]}>
          ← {crumb[0]}
        </Link>
        <p className="eyebrow mt-3.5">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </div>
    </div>
  )
}

function StudyLink({ s, className, children }: { s: Study; className: string; children: ReactNode }) {
  return s.external ? (
    <a className={className} href={s.to}>
      {children}
    </a>
  ) : (
    <Link className={className} to={s.to}>
      {children}
    </Link>
  )
}

export function WorkCards({ items }: { items: Study[] }) {
  return (
    <div className="work">
      {items.map((s) => (
        <StudyLink s={s} className="card" key={s.title}>
          <p className="kicker">{s.kicker}</p>
          <h3>{s.title}</h3>
          <p className="proof">{s.proof}</p>
          <p className="miss">
            <b>Not yet</b>
            {s.miss}
          </p>
          <span className="more">Read the case study →</span>
        </StudyLink>
      ))}
    </div>
  )
}

export function Feature({ s, children }: { s: Study; children: ReactNode }) {
  return (
    <Link className="feature" to={s.to}>
      <div>
        <p className="kicker">{s.kicker}</p>
        <h3>{s.title}</h3>
        <p className="proof">{s.proof}</p>
        <p className="miss mt-4 text-[15px] text-muted">
          <b className="mr-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand">Not yet</b>
          {s.miss}
        </p>
        <span className="more">Read the case study →</span>
      </div>
      <div>{children}</div>
    </Link>
  )
}

export function Doc({ meta, toc, children }: { meta: [string, string][]; toc: [string, string][]; children: ReactNode }) {
  return (
    <section aria-label="The story">
      <div className="wrap">
        <div className="doc">
          <aside className="rail">
            <dl>
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <ul className="toc" aria-label="On this page">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="prose">{children}</div>
        </div>
      </div>
    </section>
  )
}

export function Decision({ n, title, children, tradeoff }: { n: number; title: string; children: ReactNode; tradeoff?: string }) {
  return (
    <div className="decision">
      <span className="num">Decision {n}</span>
      <h3>{title}</h3>
      {children}
      {tradeoff && (
        <p className="tradeoff">
          <b>Trade-off:</b> {tradeoff}
        </p>
      )}
    </div>
  )
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{j === 0 ? <b>{c}</b> : c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Flow() {
  return (
    <ol className="flow" aria-label="Nine stages of an agentic action">
      {lifecycle.map((s, i) => (
        <li key={s} className={hotStages.has(s) ? 'hot' : undefined}>
          {i + 1}. {s}
        </li>
      ))}
    </ol>
  )
}

export function Quote({ text, name, role }: { text: string; name: string; role: string }) {
  return (
    <blockquote className="q">
      <p>{text}</p>
      <cite>
        <b>{name}</b>
        {role}
      </cite>
    </blockquote>
  )
}

export function Placeholder({ kind, children }: { kind: 'portrait' | 'shot'; children: string }) {
  return (
    <div className={`ph ${kind}`} role="img" aria-label={`Image to come: ${children}`}>
      <span>TODO image: {children}</span>
    </div>
  )
}

export function Todo({ children }: { children: ReactNode }) {
  return (
    <p className="todo">
      <b>TODO (RK):</b> {children}
    </p>
  )
}

export function Pager({ prev, next }: { prev?: [string, string]; next?: [string, string] }) {
  const item = (cls: string, word: string, [title, to]: [string, string]) =>
    to.startsWith('http') ? (
      <a className={cls} href={to}>
        <span>{word}</span>
        <b>{title}</b>
      </a>
    ) : (
      <Link className={cls} to={to}>
        <span>{word}</span>
        <b>{title}</b>
      </Link>
    )
  return (
    <section aria-label="More case studies">
      <div className="wrap">
        <nav className="pager" aria-label="More case studies">
          {prev ? item('prev', '← Previous', prev) : <span />}
          {next ? item('next', 'Next →', next) : <span />}
        </nav>
      </div>
    </section>
  )
}
