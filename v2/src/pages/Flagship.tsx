import { Link } from 'react-router-dom'
import { Stack } from '../components/diagrams'
import { Doc, Flow, Ledger, PageHead, Pager, Placeholder, Todo } from '../components/ui'
import { LadderTable, StreamsTable } from './shared'
import { useTitle } from '../components/useTitle'

export default function Flagship() {
  useTitle('Three streams and a stack · RK')
  return (
    <>
      <title>Three streams and a stack · RK</title>
      <PageHead
        crumb={['Work', '/work']}
        eyebrow="Flagship case study · Sprinto 2024–26"
        title="Three streams and a stack"
        lede="A design org and a design system are the same argument at two altitudes. Both are about where a decision is allowed to be made. This is how I built both at Sprinto, and what isn't proven yet."
      />
      <section id="results" aria-label="Results">
        <div className="wrap">
        <Ledger
          compact
          rows={[
            { num: '8 / 3', what: 'Designers, across three streams with different mandates.', label: 'shipped' },
            { num: '83%', what: 'Of everyday stories owned independently by designers.', label: 'measured' },
            { num: '92%', what: 'Design-system coverage against a 90% target.', small: 'NeoGrid, the second layer of the stack.', label: 'shipped' },
            { num: '1 → 5', what: 'One source file per component generates five outputs in Datum.', small: 'A working reference implementation. Not yet publicly published.', label: 'progress' },
          ]}
        />
        </div>
      </section>
      <Doc
        meta={[
          ['Role', 'Principal Product Designer. Designed and ran the operating model; set the direction and governance of the stack'],
          ['Team', '8 designers, three streams'],
          ['When', '2024–26'],
          ['Partners', 'Head of Product, engineering managers, CX'],
        ]}
        toc={[
          ['brief', 'The brief'],
          ['streams', 'Three streams'],
          ['ladder', 'The ladder'],
          ['measurement', 'Measurement'],
          ['stack', 'The four-layer stack'],
          ['ai', 'The AI stance'],
          ['datum', 'Datum, the proof'],
          ['lessons', 'What I carry forward'],
          ['not-yet', 'What didn’t work yet'],
        ]}
      >
        <h2 id="brief">The brief</h2>
        <p>
          Design didn&rsquo;t have an execution problem. It had an ownership and visibility problem. Partners in product and engineering saw a team delivering
          tasks rather than owning outcomes.
        </p>
        <p>
          The design system had the same problem in a different form. Most design-system arguments look like taste and are actually about jurisdiction. Two
          designers disagree about a button colour. Neither is wrong. What&rsquo;s missing is a rule about which layer gets to decide.
        </p>
        <p>So I treated both as one piece of work: decide who owns which question, write it down, and make the answer checkable.</p>

        <h2 id="streams">Three streams</h2>
        <p>
          A team that ships fast and a team that builds foundations can&rsquo;t be held to one bar without one of them quietly losing. So the streams
          aren&rsquo;t specialisms. They&rsquo;re different mandates, and they&rsquo;re meant to pull against each other.
        </p>
        <StreamsTable />
        <p>
          Each stream has a written brief. The part that matters most is the section on what the stream gets back from leadership. A brief that only assigns
          obligations is a task list.
        </p>

        <h2 id="ladder">The ladder</h2>
        <p>
          Most levelling frameworks describe craft quality, which nobody can disprove in a review. This ladder describes the scope of the question
          you&rsquo;re trusted to answer, which you can observe. Each rung contains the one below it.
        </p>
        <LadderTable />

        <h2 id="measurement">Measurement</h2>
        <blockquote>What changed because of this work?</blockquote>
        <p>
          That question is asked of every initiative. To make it answerable, three things are required before significant work begins: what metric will move,
          what&rsquo;s the baseline today, and how will we measure it. Ask for a baseline after launch and you get an argument. Ask during scoping and you get a
          number.
        </p>

        <h2 id="stack">The four-layer stack</h2>
        <p>Four layers, each with a clear job and an honest status.</p>
        <Stack />
        <p>
          The word doing the work in that rule is &ldquo;silently.&rdquo; Contradiction is how systems evolve. Contradiction without a marked, reasoned
          deviation is how they rot.
        </p>
        <figure>
          <Placeholder kind="shot">NeoGrid or RedPill screen, cleared for public use</Placeholder>
          <figcaption>Product screenshot to come.</figcaption>
        </figure>

        <h2 id="ai">The AI stance</h2>
        <p>
          For a compliance product, trust is the product. So AI UX is specified as behaviour, not as a visual style. An agentic action has nine stages, and
          the four marked ones are where trust is decided.
        </p>
        <Flow />
        <div className="pair">
          <div>
            <h4>Refused</h4>
            <ul>
              <li>The sparkle</li>
              <li>The glow</li>
              <li>The magic button</li>
            </ul>
          </div>
          <div>
            <h4>Required</h4>
            <ul>
              <li>A declared automation class on every AI surface</li>
              <li>A trust model on every pattern: evidence, source, timestamp, confidence, history, and whether it can be undone</li>
              <li>An escape path</li>
            </ul>
          </div>
        </div>

        <h2 id="datum">Datum, the proof</h2>
        <p>
          Datum is a reference build of the architecture I&rsquo;m proposing for NeoGrid. A proposal can be argued with. A failing build can&rsquo;t. It is a
          working reference implementation and is not yet publicly published.
        </p>
        <Ledger
          compact
          rows={[
            { num: '1 → 5', what: 'One source file per component, five generated outputs.', small: 'Registry entry, human docs, docs for AI agents, the contract for UI an agent assembles live, and the tool manifest.', label: 'progress' },
            { num: '11', what: 'Components in the registry.', label: 'progress' },
            { num: '4', what: 'Invariants the build enforces.', small: 'Including drift between source and outputs, raw style values, and text that fails AA contrast.', label: 'progress' },
          ]}
        />
        <Todo>confirm the exact wording of the four invariants. Three are named above; the fourth is missing.</Todo>

        <h2 id="lessons">What I carry forward</h2>
        <Todo>the six carry-forward lessons from your &ldquo;Three Streams and a Stack&rdquo; document go here. I didn&rsquo;t have their full text, so I haven&rsquo;t written them.</Todo>

        <h2 id="not-yet">What didn&rsquo;t work yet</h2>
        <p>
          The streams, the ladder and the baseline rule are running, but their outcomes aren&rsquo;t yet measured as a system. Next I want to know how many
          designers moved up a rung and on what evidence, and whether simplification releases show up in support-ticket volume.
        </p>
        <p>
          Coverage is not the same as reuse. The real test of the stack is whether an independent team can apply a pattern in a second workflow without us in
          the room. That review runs in January 2027.
        </p>
        <p>
          Two layers are unproven. The Constitution has no record yet of settling a real dispute, and Forge is defined with nothing shipped. The detail is in{' '}
          <Link to="/work/design-system">the design-system case study</Link> and <Link to="/work/design-org">the design-org case study</Link>.
        </p>
      </Doc>
      <Pager prev={['Work', '/work']} next={['Turning compliance from a checklist into a state', '/work/sprintox']} />
    </>
  )
}
