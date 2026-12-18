// Ported from the static lead.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function Lead() {
  useTitle("How I lead · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>How I lead</p>
          <h1>Design systems and design orgs are the same argument.</h1>
          <p className="lede">One says a lower layer may specialise a higher one but never silently contradict it. The other says each rung contains the one below it. Both are about where a decision is allowed to be made.</p>
        </div>
      </div>
      <section aria-labelledby="shift-h">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Start here</dt><dd>The shift I'm designing for, then how I run the team</dd></div></dl><ul className="toc" aria-label="On this page"><li><a href="#shift">The shift</a></li><li><a href="#principles">Five principles</a></li><li><a href="#run">How I run a design org</a></li><li><a href="#stack">The stack and the team</a></li></ul></aside>
            <div className="prose">
              <h2 id="shift">The shift I'm designing for</h2>
              <p>Every B2B product built in the last decade assumes the same thing: the user knows what they want to do, and the interface is a menu of ways to do it. AI breaks that assumption. The product should know the state of your business and act on it. My work is figuring out what that looks like when the stakes are an audit you can fail.</p>
              <table><thead><tr><th scope="col">Today's B2B product</th><th scope="col">AI-native system</th></tr></thead><tbody><tr><td>Feature-driven UI</td><td>Outcome-driven system</td></tr><tr><td>Checklists the user completes</td><td>A living compliance state</td></tr><tr><td>Readiness you assemble by hand</td><td>Continuous readiness</td></tr><tr><td>The user navigates pages</td><td>The user states intent</td></tr><tr><td>AI as a feature you open</td><td>AI as the substrate</td></tr></tbody></table>
              <div className="callout"><b>The question</b>A compliance product shouldn't answer "what do I need to do next?" It should answer "how audit-ready am I right now, and what has the system already done about it?"</div>
      
              <h2 id="principles">Five principles I hold teams to</h2>
              <ol>
                <li><strong>AI as a system, not a feature.</strong> Always present, not a button in the corner that opens a chat box.</li>
                <li><strong>Explanation over configuration.</strong> Show why a decision was made. People trust systems they can audit, not systems they can tune.</li>
                <li><strong>Human in the loop by default.</strong> Autonomy is earned step by step and gated on metrics. People authorise, approve and override.</li>
                <li><strong>Interfaces that adapt to confidence.</strong> The UI changes shape with risk and model confidence, instead of a fixed layout pretending to be certain.</li>
                <li><strong>A readable record.</strong> A running account of what the system did and why, readable by a person and by an auditor.</li>
              </ol>
      
              <h2 id="run">How I run a design org</h2>
              <p>I treat the design function like a product: it has users, a roadmap, a quality bar and metrics it's accountable for.</p>
              <ul>
                <li><strong>Design tied to business metrics.</strong> Team goals are written against NPS movement, support-ticket reduction, retention and feature adoption, not screens delivered.</li>
                <li><strong>Structure instead of my calendar.</strong> Six pods, each with an owner and a measurable charter, so design scales without routing everything through me.</li>
                <li><strong>A team operating system.</strong> Hiring, onboarding, retros, digests, weekly wins, initiative tracking and an AI prompt library, all written down.</li>
                <li><strong>Design systems as the repeatable bet.</strong> Four built from scratch across four companies: 6+ months to 8 weeks at Chargebee, 3 months to 4 weeks at Yubi, and 25% faster with 92% coverage at Sprinto.</li>
                <li><strong>Research as a standing loop.</strong> Monthly NPS analysis, five conversations a month with low-scoring customers, quarterly ticket themes, and at least ten user tests per flow before a revamp ships.</li>
                <li><strong>Governance for AI work.</strong> Human in the loop by default, autonomy gated on metrics, and a monthly design governance review. Over-automation is a managed risk, not a hoped-away one.</li>
                <li><strong>Opinionated over configurable.</strong> When a customer asks for a setting, it usually means we haven't decided something. I push the team to make the call.</li>
                <li><strong>Writing as the main tool.</strong> Strategy docs, pattern glossaries and roadmap narratives are how alignment actually happens. Much of my best design work is prose.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="stack" aria-labelledby="stack-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-h">The stack and the team</h2>
            <div><p>The system on the left, the people on the right.</p>
            <p style={{ marginTop: "12px" }}><Link className="more" to="/work/design-system">The design-system case study →</Link> &nbsp; <Link className="more" to="/work/design-org">The design-org case study →</Link></p></div>
          </div>
          <div className="lead-grid"><div><div className="stack" role="list" aria-label="The design stack, top to bottom">
        <div className="layer" role="listitem"><span className="tag">The promise</span><div><h3>Product Design Constitution</h3><p>Fourteen sections that turn brand into product law, including a written order for settling conflicts.</p></div></div>
        <div className="layer" role="listitem"><span className="tag">The material</span><div><h3>NeoGrid</h3><p>Tokens, components and accessibility contracts. The shipped foundation.</p></div></div>
        <div className="layer" role="listitem"><span className="tag">The work</span><div><h3>RedPill</h3><p>Patterns for agentic work, with a trust model as a required field.</p></div></div>
        <div className="layer" role="listitem"><span className="tag">The proof</span><div><h3>Datum</h3><p>A reference build. One source file generates five artifacts and fails the build on a bad value.</p></div></div>
        <div className="layer" role="listitem"><span className="tag">The lab</span><div><h3>Forge</h3><p>Where ideas get tested safely. Four promotion gates, and the default at each one is no.</p></div></div>
      </div>
      <p className="rule-note">One rule holds the stack together: a lower layer may specialize a higher one, but never silently contradict it.</p></div><div className="org">
        <h3 className="sub">The team</h3>
        <div className="streams">
          <div className="stream"><span>New products and AI</span><span>Bets that need room to fail</span></div>
          <div className="stream"><span>Core product</span><span>Customer commitments</span></div>
          <div className="stream"><span>Simplification and design systems</span><span>Trust, rebuilt in small wins</span></div>
        </div>
        <h3 className="sub">What each designer owns</h3>
        <div className="ladder" role="list" aria-label="Ownership ladder">
          <div className="rung" role="listitem"><b>L1</b>A solution</div>
          <div className="rung" role="listitem"><b>L2</b>A workflow</div>
          <div className="rung" role="listitem"><b>L3</b>A problem</div>
          <div className="rung" role="listitem"><b>L4</b>A business outcome</div>
        </div>
        <p className="fine" style={{ marginTop: "16px" }}>Before any significant work starts: what metric moves, what's the baseline today, and how will we measure it.</p>
      </div></div>
        </div>
      </section>
    </>
  )
}
