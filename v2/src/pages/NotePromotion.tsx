// Ported from the static note-promotion.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function NotePromotion() {
  useTitle("Promotion, not proliferation · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/notes">← Field Notes</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>August 2026 · 5 min</p>
          <h1>Promotion, not proliferation</h1>
          <p className="lede">You build a design system. You write the governance. You get adoption. Then the thing that undoes all of it is the place where your team explores.</p>
        </div>
      </div>
      <section aria-label="Essay">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Written</dt><dd>August 2026 · 5 min</dd></div><div><dt>Comes from</dt><dd>The Forge product definition</dd></div></dl>
            <ul className="toc"><li><Link to="/notes">All Field Notes</Link></li><li><Link to="/toolkit">The toolkit</Link></li></ul></aside>
            <div className="prose">
      <p>The failure mode of an internal design studio is a second, undocumented design language. Not through carelessness, but through success. Prototypes get built, someone likes one, it ships, and a component nobody registered is now in production carrying conventions nobody validated. Repeat for eighteen months and you have two design systems, one of which has no owner.</p>
      <h2>The instinct that makes it worse</h2>
      <p>The usual response is to lock exploration down: prototype only with registered components. This fails in a predictable way. Exploration that can only use existing components can't discover that a new one is needed. You've protected consistency by disabling the thing that keeps the system relevant.</p>
      <p>The studio has to be permissive. The path <em>out</em> of the studio is where the control belongs.</p>
      <h2>Four gates, default no</h2>
      <ol>
        <li><strong>Explore.</strong> Anything can be tried. It's flagged experimental, and it stays flagged.</li>
        <li><strong>Validate.</strong> Evidence of a <em>recurring</em> problem, plus a working build.</li>
        <li><strong>Standardise.</strong> Becomes a documented pattern, with states, accessibility and metrics.</li>
        <li><strong>Componentise.</strong> Only if a genuinely reusable primitive is required.</li>
      </ol>
      <p>Every promotion diagram I've seen shows things flowing left to right through the gates. That illustrates the wrong thing. <strong>Most candidates are supposed to stop.</strong> The rejects are the content. A funnel where everything reaches the end is a conveyor belt, and a conveyor belt from exploration into the design system is exactly what you were trying to prevent.</p>
      <div className="callout"><b>The default</b>Not every experiment becomes a pattern. Not every pattern needs a new component. Evidence and reuse potential are the criteria. A single screen's need is not one.</div>
      <h2>The word that carries the gate</h2>
      <p><em>Recurring.</em> At the Validate gate the question isn't "did this work?" but "has this problem appeared more than once, in more than one place, for more than one team?"</p>
      <p>One screen needing something is a screen requirement. Three screens needing it is a pattern. Almost all system bloat is a one-screen requirement that got promoted because it was well designed. Quality isn't the criterion. Frequency is.</p>
      <h2>Marked deviation beats forbidden deviation</h2>
      <p>The companion rule: if a prototype departs from the pattern library or the component system, the deviation is <em>marked</em>, with a reason.</p>
      <p>That beats forbidding deviation for two reasons. It stays honest, because people will deviate anyway and the only question is whether you find out. And it produces what the system needs: a list of marked deviations is a ranked list of where the system is failing its users.</p>
      <p>A studio with no deviations isn't a compliant studio. It's a studio nobody uses for anything hard.</p>
      <h2>Model the learning, not the artefact</h2>
      <p>One more choice makes the gates enforceable. Alongside the obvious objects (project, prototype, screen, version), four are first-class: <strong>evidence, decision, deviation and candidate pattern</strong>. Most prototyping tools model artefacts. Modelling these four means a prototype can't be separated from why it exists, the calls made inside it, where it broke the rules, and what it proposes. So the Validate gate has something real to check.</p>
      <h2>The summary</h2>
      <p>Design the incubator and its containment at the same time. An exploration environment without a promotion model is a slow leak in every system above it. And a promotion model that never rejects anything isn't governance. It's paperwork attached to a conveyor belt.</p>
      </div>
          </div>
        </div>
      </section>
    </>
  )
}
