// Ported from the static notes.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function Notes() {
  useTitle("Field Notes · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Field Notes</p>
          <h1>Working opinions from the current build.</h1>
          <p className="lede">Some of these will age badly. That's the point of writing them down with a date. Published here first, then on LinkedIn.</p>
        </div>
      </div>
      <section aria-labelledby="essays-h">
        <div className="wrap">
          <div className="section-head"><h2 id="essays-h">Essays</h2><p>Each one started as a problem inside a build and turned out to travel. That's the test of whether it was an idea or a workaround.</p></div>
          <ul className="notes">
            <li><h3><Link to="/notes/ai-ux-behaviour">AI UX is a behavior specification, not a visual style</Link></h3><span className="when">Aug 2026 · 8 min</span><p>Nine stages of an agentic action, five automation classes, and the four stages after execution where trust is decided.</p></li>
            <li><h3><Link to="/notes/jurisdictional">Most design system arguments are jurisdictional</Link></h3><span className="when">Aug 2026 · 6 min</span><p>On priority orders, ownership boundaries, and why the button-colour meeting never ends.</p></li>
            <li><h3><Link to="/notes/institutional-memory">Using AI as institutional memory, not as a chat window</Link></h3><span className="when">Aug 2026 · 5 min</span><p>Four files, two rituals, and one sentence that stops proposals from being recorded as decisions.</p></li>
            <li><h3><Link to="/notes/promotion">Promotion, not proliferation</Link></h3><span className="when">Aug 2026 · 5 min</span><p>Why the rejects are the content, and how an internal design studio quietly builds a second design system.</p></li>
            <li><h3>What I'd tell a designer starting today</h3><span className="label l-draft">Draft</span><p>From ad agencies in Chennai to leading a design team. Coming soon.</p></li>
          </ul>
        </div>
      </section>
      <section aria-labelledby="shorts-h">
        <div className="wrap">
          <div className="section-head"><h2 id="shorts-h">Short notes</h2><p>Less finished opinions. A paragraph each.</p></div>
          <div className="shorts"><div className="short"><h3>AI makes production cheap and review expensive</h3><p>Everyone budgets for the speed-up. Nobody budgets for the domain expert who now has to read three times as much generated documentation. This is the cost that will quietly eat your velocity gains.</p></div><div className="short"><h3>The PRD is the wrong artefact for AI builds</h3><p>Requirements, then plan, then tasks beat a traditional PRD by a wide margin. The format matters more than the detail. A shorter, better-structured doc hallucinates less than a thorough, badly structured one.</p></div><div className="short"><h3>Never open with a blank chat box</h3><p>Structure first. Show the actions before you invite the question. Open-endedness is a capability, not an interface.</p></div><div className="short"><h3>Enterprise-ready doesn't mean complex</h3><p>Competing with twenty-year-old GRC platforms on flexibility is a losing game. Win by being the product that looks and works simpler while solving the harder case.</p></div><div className="short"><h3>A settings request is usually an undecided design</h3><p>When customers ask for a toggle, they're often telling you that you haven't made a call. Opinionated flows beat configurable ones in almost every small-business context.</p></div><div className="short"><h3>Most UX problems are IA problems in disguise</h3><p>Seven tabs, inconsistent click targets, stacking drawers. None of those are bugs. They're the accumulated cost of never deciding what the area is for.</p></div></div>
        </div>
      </section>
    </>
  )
}
