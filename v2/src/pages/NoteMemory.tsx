// Ported from the static note-institutional-memory.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function NoteMemory() {
  useTitle("AI as institutional memory · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/notes">← Field Notes</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>August 2026 · 5 min</p>
          <h1>Using AI as institutional memory, not as a chat window</h1>
          <p className="lede">The default way teams use AI assistants throws away everything that mattered. That isn't a memory problem in the model. It's a missing ritual on your side.</p>
        </div>
      </div>
      <section aria-label="Essay">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Written</dt><dd>August 2026 · 5 min</dd></div><div><dt>Comes from</dt><dd>The operating manual behind the Sprinto design stack</dd></div></dl>
            <ul className="toc"><li><Link to="/notes">All Field Notes</Link></li><li><Link to="/toolkit">The toolkit</Link></li></ul></aside>
            <div className="prose">
      <p>You have a good conversation, you get a good answer, you close the tab. Next week you have the same conversation, get a slightly different answer, and neither version is written anywhere that outlives the session.</p>
      <p>Here's the ritual I run across four linked projects: a design constitution, a component system, a pattern library and an internal studio. Each has its own AI project, and all of them have to stay consistent with each other.</p>
      <h2>Four files, per project</h2>
      <ul>
        <li><strong>PROJECT:</strong> what this thing is, what it owns, and what it explicitly doesn't own.</li>
        <li><strong>MEMORY:</strong> current state. What's true right now, including what's unresolved.</li>
        <li><strong>DECISIONS:</strong> ratified decisions, with the decision, the reason, the impact and the status.</li>
        <li><strong>BACKLOG:</strong> what's next, and the open questions blocking it.</li>
      </ul>
      <p>Nothing exotic. The value isn't in the files. It's in the two rituals that read and write them.</p>
      <h2>The session-start ritual</h2>
      <blockquote>Read the Constitution, then PROJECT, then MEMORY, then DECISIONS, then BACKLOG. Then state the system boundary before proposing anything.</blockquote>
      <p>The order is deliberate: governing rules first, current state second, open work last. But the clause that does the work is the last one, <em>state the boundary before proposing</em>.</p>
      <p>An assistant that opens with "this project owns patterns, not primitives; component changes belong one layer down" has just prevented the most common failure: a confident, well-argued suggestion that solves the problem in the wrong layer. You catch it in the first sentence instead of at the end of an hour.</p>
      <h2>The session-end ritual</h2>
      <blockquote>Summarise what changed. Give me exact edits for MEMORY, DECISIONS and BACKLOG. Do not record proposals as accepted decisions.</blockquote>
      <p>That last sentence is the entire mechanism.</p>
      <p>Without it, the archive fills with things that sound settled because they were written down confidently. Six weeks later nobody can tell which lines were ratified and which were a suggestion everyone forgot to reject. The document degrades from a record into a mood.</p>
      <p>With it, there's a hard boundary between proposed and accepted, and crossing it requires a person. Which is the right place to require one.</p>
      <h2>The anti-drift ritual</h2>
      <p>Three projects, one shared constitution. They will drift. A decision gets ratified in one, and the other two carry on assuming the old rule. So there's a scheduled manual sync: compare the decision logs, find the contradictions, and either resolve them or record them as known deviations.</p>
      <p>This one is manual on purpose. It's the point where a person reads what accumulated and decides what's still true, and automating it would remove exactly the judgement it exists for.</p>
      <h2>The weekly cadence</h2>
      <p>Update memory. Triage the backlog. Record decisions. Fifteen minutes, same slot, every week. Memory decays continuously, not in bursts. A quarterly clean-up is archaeology. A weekly one is bookkeeping.</p>
      <h2>Why this is worth writing down</h2>
      <p>The method isn't sophisticated. It's four markdown files and two prompts. What's interesting is that almost nobody does it, and the teams that don't are producing huge volumes of AI-assisted documentation with no way to tell a suggestion from a decision.</p>
      <div className="callout"><b>The cost nobody budgets for</b>AI makes production cheap and review expensive. Any process that ignores the second half will spend its speed gains on adjudication and never notice where they went.</div>
      <h2>The rule that travels</h2>
      <p>If you use an AI assistant on anything that has to stay true for months, you need three things it doesn't give you by default:</p>
      <ol>
        <li>A <strong>read order</strong> that puts governing rules before current state.</li>
        <li>A <strong>write boundary</strong> between proposed and accepted, enforced by one sentence in the prompt.</li>
        <li>A <strong>reconciliation ritual</strong> that a person performs, on a schedule.</li>
      </ol>
      <p>Everything else is preference.</p>
      </div>
          </div>
        </div>
      </section>
    </>
  )
}
