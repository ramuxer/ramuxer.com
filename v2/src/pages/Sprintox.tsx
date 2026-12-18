// Ported from the static work-sprintox.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function Sprintox() {
  useTitle("SprintoX case study · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/work">← Work</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Case study · SprintoX · Sprinto 2025–26</p>
          <h1>Turning compliance from a checklist into a state</h1>
          <p className="lede">Sprinto's growth was capped by a human bottleneck: every small customer needed a technical account manager to walk them to audit readiness. SprintoX is the bet that the system can do that itself.</p>
        </div>
      </div>
      <section aria-label="Results">
        <div className="wrap">
          <div className="ledger compact"><div className="row"><div className="num">5–6 hrs → 40 min</div><div className="what"><b>Technical account manager time per customer setup.</b></div><span className="label l-shipped">Shipped</span></div><div className="row"><div className="num">100%</div><div className="what"><b>Of sub-25-employee onboardings run through SprintoX.</b></div><span className="label l-shipped">Shipped</span></div><div className="row"><div className="num">−50%</div><div className="what"><b>Onboarding sessions in the pilot.</b></div><span className="label l-measured">Measured</span></div><div className="row"><div className="num">70%</div><div className="what"><b>Cut in setup time for companies under 25 people.</b><small>The next goal for the pilot segment.</small></div><span className="label l-target">Target</span></div></div>
        </div>
      </section>
      <section aria-label="The story">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Role</dt><dd>Design leadership: AI-first strategy, the end-to-end journey, and the pattern language</dd></div><div><dt>Stream</dt><dd>New products and AI</dd></div><div><dt>When</dt><dd>2025–26</dd></div><div><dt>Worked with</dt><dd>Product, GTM and R&amp;D leadership</dd></div></dl><ul className="toc" aria-label="On this page"><li><a href="#problem">The real problem</a></li><li><a href="#decisions">Three decisions</a></li><li><a href="#changed">What changed</a></li><li><a href="#not-yet">What didn't work yet</a></li></ul></aside>
            <div className="prose">
      <h2 id="problem">The real problem</h2>
      <p>Compliance onboarding was a services workflow wearing a product's clothes. Customers sat through several onboarding sessions led by a technical account manager. The product told them what to do, and people filled every gap in between.</p>
      <p>That model doesn't scale to companies with under 100 people. It also can't win against twenty-year-old enterprise GRC platforms on flexibility. They will always have more settings than we do.</p>
      <p>So the question changed. We stopped asking "which feature is missing?" and started asking, phase by phase across the journey: <strong>is this step necessary, does a person support it today, can it be self-serve, can it be autonomous?</strong></p>
      
      <h2 id="decisions">Three decisions</h2>
      <div className="decision">
        <span className="num">Decision 1</span>
        <h3>Reframe the product from task-driven to state-driven</h3>
        <p>The easy path was to add AI features to the existing flows. I pushed for a different frame instead: the product should hold a living compliance state and act on it. The question a customer cares about isn't "what do I do next?" It's "how audit-ready am I right now, and what has the system already done about it?"</p>
        <p className="tradeoff"><b>Trade-off:</b> belief over completeness. We chose to ship one journey that feels autonomous rather than ten that feel assisted. That frame is now the narrative across product, GTM and R&amp;D planning.</p>
      </div>
      <div className="decision">
        <span className="num">Decision 2</span>
        <h3>Score every phase of the journey on an autonomy ladder</h3>
        <p>"Add AI" is not a roadmap. I mapped the full customer journey into phases and scored each one on how much the system could be trusted to do alone. Each row below is a bet, sequenced so trust is earned before it's spent.</p>
        <div className="table-scroll"><table><thead><tr><th scope="col">Journey phase</th><th scope="col">Where it was</th><th scope="col">Where it's going</th></tr></thead><tbody><tr><td>Gap analysis</td><td>A person decides which policies, risks and controls apply</td><td>The system decides from the org setup. Already autonomous</td></tr><tr><td>Integrations</td><td>An agent exists, but it's slow and user-driven</td><td>Discovers and runs integrations in the background</td></tr><tr><td>Setup: people, tech, process</td><td>People and tech solved; process still manual</td><td>The system decides the right setup for an SMB</td></tr><tr><td>Fixing external gaps</td><td>The fix-it agent needs help per monitor type</td><td>Fixes most external gaps without the user noticing</td></tr><tr><td>Fixing internal gaps</td><td>A TAM moves the customer to the main app</td><td>Tasks disappear; users see outcomes</td></tr><tr><td>Audit prep</td><td>TAM-heavy, chasing evidence after the fact</td><td>An audit agent reviews evidence before the audit</td></tr><tr><td>Auditor interaction</td><td>Manual responses, high coordination cost</td><td>The system handles most auditor queries</td></tr></tbody></table></div>
        <p className="tradeoff"><b>Trade-off:</b> autonomy over manual control, and opinionated flows over customisation. Some customers will want settings we deliberately left out.</p>
      </div>
      <div className="decision">
        <span className="num">Decision 3</span>
        <h3>Make AI quality something you can review</h3>
        <p>I built the pattern language for the journey: explanation layers, confidence signals, controls to steer the agent, a way to refine its output, and a plain-language audit trail of what it did. Then I mapped which patterns each module needs.</p>
        <p>I also set the measurement frame, so "is the AI good?" became a question with numbers: how much output ships with a reason attached, how often people override it (a trust signal, not a failure), how accurate its predictions are, and how much time each workflow saves.</p>
        <p className="tradeoff"><b>Trade-off:</b> more design and instrumentation work up front, in exchange for being able to say when autonomy has been earned.</p>
      </div>
      
      <h2 id="changed">What changed</h2>
      <p>Setup dropped from 5–6 hours of account-manager time to 40 minutes, and every onboarding for companies under 25 people now runs through SprintoX. The pilot halved onboarding sessions.</p>
      <div className="callout"><b>How AI was used</b>AI is the product here, so the design work was deciding where it's allowed to act alone. The system interrupts people only when its confidence drops. Everything else happens in the background and shows up as a state, not a to-do list.</div>
      
      <h2 id="not-yet">What didn't work yet</h2>
      <p>Enterprise customers haven't adopted it the way smaller ones have. The reasons are accuracy and trust: larger companies have messier setups, and a system that's right most of the time isn't good enough when the stakes are an audit you can fail. That gap now shapes what we build next.</p>
      <blockquote>The hard part wasn't the AI. It was convincing an organisation to trade completeness for belief.</blockquote>
      </div>
          </div>
        </div>
      </section>
      <section><div className="wrap"><nav className="pager" aria-label="More case studies"><Link className="prev" to="/work/three-streams-and-a-stack"><span>← Previous</span><b>Three streams and a stack</b></Link><Link className="next" to="/work/ask-ai"><span>Next →</span><b>Conversation as the control plane</b></Link></nav></div></section>
    </>
  )
}
