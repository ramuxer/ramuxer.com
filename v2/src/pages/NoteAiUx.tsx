// Ported from the static note-ai-ux-behaviour.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function NoteAiUx() {
  useTitle("AI UX is a behavior specification · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/notes">← Field Notes</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>August 2026 · 8 min</p>
          <h1>AI UX is a behavior specification, not a visual style</h1>
          <p className="lede">Most of what's published about designing AI interfaces is about how they should look. For a product where trust is the product, that's the wrong layer entirely.</p>
        </div>
      </div>
      <section aria-label="Essay">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Written</dt><dd>August 2026 · 8 min</dd></div><div><dt>Comes from</dt><dd>The RedPill pattern framework</dd></div></dl>
            <ul className="toc"><li><Link to="/notes">All Field Notes</Link></li><li><Link to="/toolkit">The toolkit</Link></li></ul></aside>
            <div className="prose">
      <p>The glow. The gradient. The sparkle icon. Where the chat box goes. An AI interface that <em>looks</em> trustworthy and isn't is worse than one that looks like nothing at all. It has spent the user's confidence on a signal it can't back.</p>
      <p>So the specification has to be about behaviour. Here's the one I use.</p>
      <h2>Nine stages</h2>
      <ol className="flow"><li>Signal</li><li className="arrow" aria-hidden="true">→</li><li>Analysis</li><li className="arrow" aria-hidden="true">→</li><li>Recommendation</li><li className="arrow" aria-hidden="true">→</li><li>Action</li><li className="arrow" aria-hidden="true">→</li><li className="hot">Approval</li><li className="arrow" aria-hidden="true">→</li><li>Execution</li><li className="arrow" aria-hidden="true">→</li><li className="hot">Verification</li><li className="arrow" aria-hidden="true">→</li><li className="hot">Evidence</li><li className="arrow" aria-hidden="true">→</li><li className="hot">Recovery</li></ol>
      <p>Most AI product design covers the first three stages carefully and treats the rest as engineering. That's exactly backwards. The first three show capability. The last four are where trust is earned or destroyed.</p>
      <p><strong>Signal.</strong> Something changed. Does the user see the detection, or only the notification? Showing the detection teaches them what the system watches, which is the start of being able to predict it.</p>
      <p><strong>Analysis.</strong> What the system inferred, and from what. This is where most interfaces go quiet. "We found an issue" without "because these three checks have disagreed since Tuesday" is a claim the user has to take on faith.</p>
      <p><strong>Recommendation.</strong> With the reason visible, not tucked into a tooltip. A tooltip is where you put information you've decided is optional. Reasoning never is.</p>
      <p><strong>Action and approval.</strong> The stage that decides the interface. See the five classes below.</p>
      <p><strong>Execution.</strong> Progress shown honestly, including what hasn't been done yet. A progress bar that only shows completion is a small lie that gets discovered at the worst moment.</p>
      <p><strong>Verification.</strong> Did the intended change actually happen? "I ran the command" and "the state is now correct" are different claims. Conflating them is how automated systems lose credibility in one incident.</p>
      <p><strong>Evidence.</strong> What supports the verification. In compliance that's literal: the artefact an auditor will read. Everywhere else, it's what the user needs when they have to defend the decision to someone else.</p>
      <p><strong>Recovery.</strong> Undo, with history kept. A working undo changes behaviour before anyone uses it. People try things they'd otherwise avoid. Recovery isn't a safety net. It's an adoption mechanism.</p>
      <h2>Five automation classes</h2>
      <p>Every AI surface has to declare which class it is, and the declaration decides the interface. It's a routing rule, not a taxonomy for a slide.</p>
      <div className="table-scroll"><table><thead><tr><th scope="col">Class</th><th scope="col">The system may</th><th scope="col">The interface must show</th></tr></thead><tbody><tr><td><b>Informational</b></td><td>Surface a finding. Nothing else</td><td>The finding, its source, how recent</td></tr><tr><td><b>Suggested</b></td><td>Propose. A person starts it</td><td>The proposal, the reason, the option to do nothing</td></tr><tr><td><b>Auto-executable</b></td><td>Act reversibly, then report</td><td>What changed, when, and how to undo it</td></tr><tr><td><b>Approval-required</b></td><td>Prepare. A person authorises</td><td>The exact action, its reach, who's approving</td></tr><tr><td><b>Blocked</b></td><td>Nothing, at any confidence</td><td>Why it's blocked, and what would change that</td></tr></tbody></table></div>
      <p>Plot these on risk against reversibility and they stop being arbitrary. Easy to undo and low risk is where auto-execution belongs. Hard to undo is where approval belongs, however confident the model is. Confidence isn't the axis that matters when the action can't be undone.</p>
      <p>The class teams skip is <strong>blocked</strong>. Every system needs actions it will never automate, declared up front, with the reason. A system with no blocked class is telling you it hasn't thought about its own limits, and users notice faster than you'd expect.</p>
      <h2>The trust model, as a required field</h2>
      <p>In the pattern documentation, the trust model isn't a section people write if they have time. It's one of sixteen required points, with six sub-fields: evidence, source, timestamp, confidence, history and reversibility. Making it required is the whole mechanism. Optional documentation describes what a thoughtful designer did. Required documentation is a specification other people have to meet.</p>
      <h2>What this rules out</h2>
      <blockquote>Never define AI UX only with a magic button, a sparkle, a gradient, or a chat surface.</blockquote>
      <p>Also no anthropomorphism, no motion that exists to make the product feel like AI, no permanent alert styling, no unexplained automation, and no hidden irreversible actions. Each of these signals intelligence instead of demonstrating it. They're cheap to build and they work once.</p>
      <h2>One principle that shouldn't be domain-specific</h2>
      <div className="callout"><b>Calm by default</b>Do not make compliance feel permanently urgent.</div>
      <p>A system that watches all the time will find something all the time. If every finding is styled as an alert, the interface teaches users to ignore it, and the one that mattered arrives looking exactly like the eleven that didn't. In a monitoring product, calm isn't an aesthetic. It's what keeps the signal readable.</p>
      <h2>The portable checklist</h2>
      <ol>
        <li>Which of the nine stages does our interface actually show? Name the missing ones.</li>
        <li>What automation class is each AI surface? Is it written down where a reviewer can check?</li>
        <li>Is verification a separate state from execution?</li>
        <li>Is there a working undo, and does the user know about it before acting?</li>
        <li>What's in our blocked class? If the answer is nothing, that's the finding.</li>
      </ol>
      </div>
          </div>
        </div>
      </section>
    </>
  )
}
