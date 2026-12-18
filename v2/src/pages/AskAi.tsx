// Ported from the static work-ask-ai.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function AskAi() {
  useTitle("Ask AI case study · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/work">← Work</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Case study · Ask AI · Sprinto 2025–26</p>
          <h1>Conversation as the control plane</h1>
          <p className="lede">Most B2B AI features are a chatbot bolted onto a dashboard. Ask AI is an action layer: it knows what you're looking at, carries the context, and is reused across the product instead of rebuilt per page.</p>
        </div>
      </div>
      <section aria-label="Results">
        <div className="wrap">
          <div className="ledger compact"><div className="row"><div className="num">15+</div><div className="what"><b>Product pages running the same entity-aware drawer.</b></div><span className="label l-shipped">Shipped</span></div><div className="row"><div className="num">12+</div><div className="what"><b>AI UX patterns folded into the design system, with guardrails.</b></div><span className="label l-shipped">Shipped</span></div><div className="row"><div className="num">4</div><div className="what"><b>Entity agents in version one: staff, risks, vendors and trainings.</b></div><span className="label l-progress">In progress</span></div><div className="row"><div className="num">≥90%</div><div className="what"><b>Of AI outputs shipped with a visible reason.</b><small>The standard every Ask AI surface is held to.</small></div><span className="label l-target">Target</span></div></div>
        </div>
      </section>
      <section aria-label="The story">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Role</dt><dd>Directed the UX and the interaction model</dd></div><div><dt>Surface</dt><dd>15+ product pages, one component</dd></div><div><dt>When</dt><dd>2025–26</dd></div><div><dt>Related launch</dt><dd>AI Security Questionnaire, launched on Product Hunt</dd></div></dl><ul className="toc" aria-label="On this page"><li><a href="#problem">The real problem</a></li><li><a href="#decisions">Three decisions</a></li><li><a href="#changed">What changed</a></li><li><a href="#not-yet">What didn't work yet</a></li></ul></aside>
            <div className="prose">
      <h2 id="problem">The real problem</h2>
      <p>AI in B2B usually fails the same way. Users have to discover a feature, then work out what to say to it. The result is a chat box that demos well and rarely gets opened again.</p>
      <p>Sprinto also had a mess underneath: a different drawer on almost every page, and drawers stacking on top of drawers. Any AI layer built on that would inherit the mess.</p>
      
      <h2 id="decisions">Three decisions</h2>
      <div className="decision">
        <span className="num">Decision 1</span>
        <h3>No blank chat box</h3>
        <p>The drawer opens with a list of actions the system can actually perform on this record. Structure first, open questions second. People learn what it can do before they type anything.</p>
        <p className="tradeoff"><b>Trade-off:</b> less of the "ask me anything" magic, in exchange for features people actually use. Open-endedness is a capability, not an interface.</p>
      </div>
      <div className="decision">
        <span className="num">Decision 2</span>
        <h3>Aware of the record, not the page</h3>
        <p>One component adapts to whatever object you're looking at (staff, risks, vendors, trainings) instead of a custom drawer per screen. That's why it reached 15+ pages without a redesign.</p>
        <p>Context is inherited, not asked for. Open it on the vendor page and it already knows which vendors are in scope. It acts; it doesn't interrogate. Along the way we set a rule of one drawer at a time, which removed a whole class of "where am I?" bugs.</p>
        <p className="tradeoff"><b>Trade-off:</b> a harder component to design and govern, in exchange for one thing to maintain instead of fifteen.</p>
      </div>
      <div className="decision">
        <span className="num">Decision 3</span>
        <h3>Test it against the old way, don't replace on faith</h3>
        <p>We rolled it out behind feature flags, with a fallback to the old drawers, so the new model was tested against the old one. Empty states stayed honest: with no staff imported yet, the drawer still opens and tells you to connect an identity provider first.</p>
        <p className="tradeoff"><b>Trade-off:</b> a slower rollout and two systems running side by side for a while.</p>
      </div>
      
      <h2 id="changed">What changed</h2>
      <p>The same action layer now runs on 15+ pages, and 12+ AI patterns live in the design system with their guardrails attached: where the answer came from, how confident it is, and how to get out. If conversation is the control plane, the product also stops being tied to its own screens. The same actions can be called from the app, from Slack, or from an AI assistant.</p>
      <div className="callout"><b>The bar I set</b>Not impressive, just useful. An AI feature earns its place when it removes a navigation step, not when it demos well.</div>
      
      <h2 id="not-yet">What didn't work yet</h2>
      <p>The quality of the output is still in progress. Some answers aren't good enough yet, and in compliance a confident wrong answer costs more than no answer. So we treat quality as a measured thing: how much output ships with a reason (the standard is at least 90%), how often people override it, and whether the action actually saved a step. Each round, we change what those numbers point at.</p>
      </div>
          </div>
        </div>
      </section>
      <section><div className="wrap"><nav className="pager" aria-label="More case studies"><Link className="prev" to="/work/sprintox"><span>← Previous</span><b>Turning compliance from a checklist into a state</b></Link><Link className="next" to="/work/design-system"><span>Next →</span><b>A design system is an organizational decision system</b></Link></nav></div></section>
    </>
  )
}
