// Ported from the static workbench.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function Workbench() {
  useTitle("Workbench · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Workbench</p>
          <h1>I still build.</h1>
          <p className="lede">The market wants leaders who can drop into the file. These are the things I make with my own hands, mostly so the team has something better to design against.</p>
        </div>
      </div>
      <section aria-labelledby="code-h">
        <div className="wrap">
          <div className="section-head"><h2 id="code-h">Prototypes in real code</h2><p>I prototype in code to test behaviour, states and recovery, which static mockups can't show.</p></div>
          <div className="bench">
            <div className="bench-item"><span className="eyebrow">React · 2026</span><h3>A Sprinto app on shadcn/ui</h3><p>A full multi-screen flow: app shell and dashboard, an evidence registry, and the AI Playground. Working code on Base UI primitives, Tailwind v4 and Next.js, not mockups.</p></div>
            <div className="bench-item"><span className="eyebrow">React · 2026</span><h3>A document registry table</h3><p>Grouped views, sticky collapsible groups, infinite scroll, loading states and multi-level row selection. Tables are where design systems usually give up, so I start there.</p></div>
            <div className="bench-item"><span className="eyebrow">React, Vite, Tailwind</span><h3>The RedPill prototype</h3><p>A monitors surface with saved views, a structured filter model of field plus operator plus value, real compliance records, theme switching and undo, with analytics attached.</p></div>
          </div>
          <p className="fine" style={{ marginTop: "28px" }}>Screens from current work will appear here as they're cleared for sharing.</p>
        </div>
      </section>
      <section aria-labelledby="datum-h">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>What</dt><dd>A reference build of the architecture I'm proposing for NeoGrid</dd></div><div><dt>Status</dt><dd><span className="label l-progress">In progress</span> Not the shipped system, not yet public</dd></div><div><dt>Licence</dt><dd>MIT</dd></div></dl></aside>
            <div className="prose">
              <h2 id="datum-h">Datum: governance you can run</h2>
              <p>Every design leader says accessibility is part of the component contract, not a finishing pass. In Datum, it's a build failure.</p>
              <p>The idea is two AI pipelines and one source of truth. A coding agent writes reviewed source into a repository. A runtime agent assembles UI live for a user, constrained and checked at a hard boundary. Both read the same file per component, and five artifacts are generated from it. Nothing downstream is written by hand, and the build fails on drift.</p>
              <table><thead><tr><th scope="col">Rule</th><th scope="col">How it's enforced</th></tr></thead><tbody><tr><td>One source of truth</td><td>A drift check regenerates every artifact and fails if a committed file differs</td></tr><tr><td>Total styling control</td><td>A custom lint rule rejects raw hex, rgb and px values in component files</td></tr><tr><td>Constrained live UI only</td><td>Agents pick registered components and fill validated props. They never write markup</td></tr><tr><td>Accessibility as a gate</td><td>Contrast is checked against real theme colours, light and dark, at 4.5:1. Every component must fill in its accessibility field</td></tr></tbody></table>
              <p>So far: 11 registry items, a data-grid subsystem with views, filters and an AI agent slot, adapters for two AI frameworks, a docs site, and an OKLCH colour space, across 12 commits.</p>
              <blockquote>A proposal can be argued with. A red build can't.</blockquote>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="ai-h">
        <div className="wrap">
          <div className="section-head"><h2 id="ai-h">AI that knows our rules</h2><p>How I make AI tools behave like members of the team instead of a chat window.</p></div>
          <div className="bench">
            <div className="bench-item"><span className="eyebrow">Skill</span><h3>neogrid-ds</h3><p>A design-system skill so AI agents build with NeoGrid's patterns, tokens and composition rules instead of inventing their own.</p></div>
            <div className="bench-item"><span className="eyebrow">Ritual</span><h3>Four files, two rituals</h3><p>PROJECT, MEMORY, DECISIONS and BACKLOG for every system, read in a fixed order at the start of a session. At the end, one rule: never record a proposal as a decision. <Link className="more" to="/notes/institutional-memory">Read the note →</Link></p></div>
            <div className="bench-item"><span className="eyebrow">Skill</span><h3>prompt-master and project instructions</h3><p>A personal prompt skill, and project instructions that keep facts, guesses and decisions apart and flag risks before anyone asks.</p></div>
          </div>
        </div>
      </section>
      <section aria-labelledby="colo-h">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Built with</dt><dd>HTML, CSS and a small Python build script</dd></div><div><dt>Type</dt><dd>Archivo and IBM Plex</dd></div></dl></aside>
            <div className="prose">
              <h2 id="colo-h">How this site was made</h2>
              <p>Written with the same workflow I teach the team. I gathered my own archives, wrote down every claim with how it was verified, settled conflicts between sources, and only then built pages. AI did much of the drafting and coding. I made the calls.</p>
              <p>Every number carries a label: Shipped, Measured, In progress or Target. Work that isn't public yet stays off the site until it is.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
