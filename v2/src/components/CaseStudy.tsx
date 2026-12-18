// Decision-led case study page: hero with three figures and a clip, the one-minute tour with jump points,
// chapters that each open with a decision, the phone view, the numbers, lessons and "Not yet".
// Data lives in src/studies.ts. Styles are under "Case study pages (2026-12)" in index.css.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { CaseStudyData, Clip, Fig } from '../studies'
import { Label, Ledger, Pager, Placeholder } from './ui'
import { useTitle } from './useTitle'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A silent clip that plays only while it is on screen. With reduced motion it shows the poster and controls instead.
function Video({ src, poster, alt, className }: { src: string; poster?: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [still] = useState(reduced)
  useEffect(() => {
    const v = ref.current
    if (!v || still) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== 'auto') v.preload = 'auto'
          v.play().catch(() => {})
        } else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [still])
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" controls={still} aria-label={alt} />
}

function Frame({ clip, base: own }: { clip: Clip; base: string }) {
  const base = clip.from ? `/cases/${clip.from}` : own
  const media =
    clip.kind === 'concept' ? (
      <div className="cs-concept" role="img" aria-label={clip.alt}>
        {clip.sketch}
      </div>
    ) : clip.kind === 'placeholder' ? (
      <Placeholder kind="shot">{clip.src}</Placeholder>
    ) : clip.kind === 'video' ? (
      <Video src={`${base}/${clip.src}`} poster={clip.poster && `${base}/${clip.poster}`} alt={clip.alt} />
    ) : (
      <img src={`${base}/${clip.src}`} alt={clip.alt} loading="lazy" />
    )
  return (
    <figure className={clip.phone ? 'cs-clip phone' : 'cs-clip'}>
      <div className="cs-frame">
        {!clip.phone && (
          <div className="cs-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            {clip.title && <span>{clip.title}</span>}
          </div>
        )}
        {media}
      </div>
      <figcaption>
        <b>{clip.caption[0]}</b> {clip.caption[1]}
      </figcaption>
    </figure>
  )
}

function Figs({ items }: { items: Fig[] }) {
  return (
    <div className="cs-figs">
      {items.map((f) => (
        <div className="cs-fig" key={f.num + f.what}>
          <div className="n">{f.num}</div>
          <p>{f.what}</p>
          <div className="src">
            <Label kind={f.label} />
            {f.source && <span>{f.source}</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

function Tour({ tour, base }: { tour: NonNullable<CaseStudyData['tour']>; base: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [at, setAt] = useState(-1)
  const jump = (t: number) => {
    const v = ref.current
    if (!v) return
    v.currentTime = t
    v.play().catch(() => {})
  }
  return (
    <section id="tour" className="cs-tour" aria-labelledby="tour-h">
      <div className="wrap">
        <h2 id="tour-h">The one-minute tour</h2>
        <p className="cs-note">{tour.note}</p>
        <div className="cs-frame">
          <video
            ref={ref}
            src={`${base}/${tour.src}`}
            poster={`${base}/${tour.poster}`}
            muted
            playsInline
            controls
            preload="metadata"
            aria-label={tour.alt}
            onTimeUpdate={(e) => {
              const t = e.currentTarget.currentTime
              let k = -1
              tour.beats.forEach(([, b], i) => {
                if (t >= b - 0.2) k = i
              })
              setAt(k)
            }}
          />
        </div>
        <ol className="cs-beats" aria-label="Jump to a moment in the tour">
          {tour.beats.map(([label, t], i) => (
            <li key={label}>
              <button type="button" aria-current={at === i ? 'step' : undefined} onClick={() => jump(t)}>
                <b>{i + 1}</b> {label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default function CaseStudy({ s, prev, next }: { s: CaseStudyData; prev?: [string, string]; next?: [string, string] }) {
  useTitle(`${s.title.split(':')[0]} · RK`)
  const base = `/cases/${s.slug}`
  let n = 0
  const tags = s.chapters.map((c) => c.kicker ?? `Decision ${++n}`)
  return (
    <>
      <section className="cs-hero" aria-labelledby="cs-h">
        <div className="wrap">
          <Link className="crumb" to="/work">
            ← Work
          </Link>
          <p className="eyebrow">{s.kicker}</p>
          <h1 id="cs-h">{s.title}</h1>
          <p className="lede">{s.lede}</p>
          <dl className="cs-meta">
            <div>
              <dt>My role</dt>
              <dd>{s.role}</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>{s.team}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{s.when}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{s.stack}</dd>
            </div>
          </dl>
          <Figs items={s.figures} />
          <Frame clip={s.hero} base={base} />
          {s.tour && (
            <p className="cs-jump">
              <a href="#tour">Watch the one-minute tour</a>
            </p>
          )}
        </div>
      </section>

      <nav className="cs-chapters" aria-label="Decisions in this case study">
        <div className="wrap">
          <ol>
            {s.chapters.map((c, i) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  {!c.kicker && <span>{tags[i]}</span>} {c.nav}
                </a>
              </li>
            ))}
            <li>
              <a href="#not-yet">
                <span>Last</span> What isn’t proven yet
              </a>
            </li>
          </ol>
        </div>
      </nav>

      {s.tour && <Tour tour={s.tour} base={base} />}

      {s.chapters.map((c, i) => (
        <section id={c.id} className="cs-chapter" aria-labelledby={`${c.id}-h`} key={c.id}>
          <div className="wrap">
            <p className="cs-kick">{c.kicker ?? `${tags[i]} · ${c.nav}`}</p>
            <h2 id={`${c.id}-h`}>{c.decision}</h2>
            <div className="cs-body">
              {c.body.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
              {c.tradeoff && (
                <p className="tradeoff">
                  <b>Trade-off:</b> {c.tradeoff}
                </p>
              )}
            </div>
            {c.points && (
              <div className="cs-points">
                {c.points.map((p) => (
                  <div key={p.title}>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    {p.tradeoff && (
                      <p className="tradeoff">
                        <b>Trade-off:</b> {p.tradeoff}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
            {c.content && <div className="cs-content">{c.content}</div>}
            {c.figs && <Figs items={c.figs} />}
            {c.clips && (
              <div className={c.clips.length === 1 ? 'cs-clips one' : 'cs-clips'}>
                {c.clips.map((k) => (
                  <Frame clip={k} base={base} key={k.src} />
                ))}
              </div>
            )}
          </div>
        </section>
      ))}

      {s.phone && (
        <section className="cs-chapter cs-phone" aria-label="On a phone">
          <div className="wrap">
            <Frame clip={s.phone} base={base} />
          </div>
        </section>
      )}

      <section id="numbers" className="cs-chapter" aria-labelledby="numbers-h">
        <div className="wrap">
          <p className="cs-kick">By the numbers</p>
          <h2 id="numbers-h">What it adds up to</h2>
          <Ledger rows={s.numbers.map((f) => ({ num: f.num, what: f.what, small: f.source, label: f.label }))} />
          {s.sourceNote && <p className="cs-note">{s.sourceNote}</p>}
        </div>
      </section>

      {s.lessons.length > 0 && (
        <section id="lessons" className="cs-chapter" aria-labelledby="lessons-h">
          <div className="wrap">
            <p className="cs-kick">What I carry forward</p>
            <h2 id="lessons-h">Lessons</h2>
            <div className="cs-points">
              {s.lessons.map((l) => (
                <div key={l.title}>
                  <h3>{l.title}</h3>
                  <p>{l.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="not-yet" className="cs-chapter cs-notyet" aria-labelledby="not-yet-h">
        <div className="wrap">
          <p className="cs-kick">Not yet</p>
          <h2 id="not-yet-h">What isn’t proven yet</h2>
          <div className="cs-body">{typeof s.notYet === 'string' ? <p>{s.notYet}</p> : s.notYet}</div>
        </div>
      </section>

      <Pager prev={prev} next={next} />
    </>
  )
}
