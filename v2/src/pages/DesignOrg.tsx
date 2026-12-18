import { Decision, Doc, Ledger, PageHead, Pager, Quote } from '../components/ui'
import { LadderTable, StreamsTable } from './shared'
import { useTitle } from '../components/useTitle'

export default function DesignOrg() {
  useTitle('Design org case study · RK')
  return (
    <>
      <title>Designing a design org that works without me in the room · RK</title>
      <PageHead
        crumb={['Work', '/work']}
        eyebrow="Case study · Design org · Sprinto 2024–26"
        title="Designing a design org that works without me in the room"
        lede="I treat the design function like a product: it has users, a roadmap, a quality bar, and metrics it's accountable for. Most of my leverage now comes from what the team can do without me."
      />
      <section id="results" aria-label="Results">
        <div className="wrap">
        <Ledger
          compact
          rows={[
            { num: '8', what: 'Designers across three streams.', label: 'shipped' },
            { num: '6', what: 'Pods, each with an owner and a measurable charter.', small: 'Value Engineering, Zero Friction, ATP, SprintoX, Standardization, 0→1 Products.', label: 'shipped' },
            { num: '83%', what: 'Of everyday stories owned independently by designers.', label: 'measured' },
            { num: '20', what: 'Goals tracked weekly, each linked to customer evidence.', label: 'shipped' },
            { num: '4–5', what: 'Small fixes shipped by designers in one week through Builder OS.', small: 'With an engineering review loop of 30 minutes to a day.', label: 'measured' },
          ]}
        />
        </div>
      </section>
      <Doc
        meta={[
          ['Role', 'Designed and ran the operating model; co-created and orchestrated Builder OS'],
          ['Team', '8 designers, three streams'],
          ['When', '2024–26'],
          ['Partners', 'Head of Product, engineering managers, CX'],
        ]}
        toc={[
          ['problem', 'The real problem'],
          ['decisions', 'Four decisions'],
          ['builder', 'Builder OS'],
          ['changed', 'What changed'],
          ['not-yet', 'What didn’t work yet'],
        ]}
      >
        <h2 id="problem">The real problem</h2>
        <p>Design didn&rsquo;t have an execution problem. It had an ownership and visibility problem. Partners in product and engineering saw a team delivering tasks rather than owning outcomes, and designers weren&rsquo;t in enough customer conversations. Good work existed, but the rest of the company couldn&rsquo;t see it.</p>

        <h2 id="decisions">Four decisions</h2>
        <Decision n={1} title="Gather evidence before changing anything" tradeoff="a few weeks slower to start, in exchange for a plan the partners had already shaped.">
          <p>Before any calibration, I ran one-to-one retros with product and engineering leaders and asked what they needed from design. I acknowledged my own gaps in that process too. Then I wrote a response to each concern, with a named signal we&rsquo;d watch for each one.</p>
        </Decision>
        <Decision n={2} title="Three streams with deliberately different definitions of good" tradeoff="designers in core product moved closer to their PMs, which gives up some design-org control for clearer accountability.">
          <p>A team that ships fast and a team that builds foundations can&rsquo;t be held to one bar without one of them quietly losing. So the streams aren&rsquo;t specialisms. They&rsquo;re different mandates, and they&rsquo;re meant to pull against each other.</p>
          <StreamsTable />
          <p>Each stream has a written brief. The part that matters most isn&rsquo;t the mandate. It&rsquo;s the section on what the stream gets back from leadership. A brief that only assigns obligations is a task list.</p>
        </Decision>
        <Decision n={3} title="Level people by the size of the question they own" tradeoff="it's uncomfortable on purpose. That discomfort is what makes it useful.">
          <p>Most levelling frameworks describe craft quality, which nobody can disprove in a review. This ladder describes the scope of the question you&rsquo;re trusted to answer, which you can observe. Each rung contains the one below it.</p>
          <LadderTable />
        </Decision>
        <Decision n={4} title="Ask for the baseline before the work, not after">
          <p>The question every initiative has to answer is &ldquo;what changed because of this work?&rdquo; So before significant work begins, three answers are required: what metric will move, what&rsquo;s the baseline today, and how will we measure it. Ask for a baseline after launch and you get an argument. Ask during scoping and you get a number.</p>
          <p>Simplification gets one more filter: <strong>will a customer or a CX teammate notice this changed, and feel relief?</strong> It rules out a surprising amount of work that&rsquo;s genuinely better and genuinely invisible.</p>
        </Decision>

        <h2 id="builder">Builder OS</h2>
        <p>Builder OS is an R&amp;D initiative I co-created and orchestrated. It lets designers and PMs, not just engineers, ship features with AI coding tools. It included a GitHub agent for small fixes (copy, typography, mappings, regressions), the design system exposed inside the coding tool so builds use real components, and a repeatable builder workflow.</p>
        <p>It produced the most surprising lessons of my year:</p>
        <ul>
          <li><strong>Review cost goes up, not down.</strong> AI speeds up production and inflates documentation. The domain expert who has to read three times as much became the new bottleneck.</li>
          <li><strong>Traditional PRDs are the wrong format for AI.</strong> A flow of requirements, then plan, then tasks hallucinated far less.</li>
          <li><strong>Small features aren&rsquo;t simple.</strong> Without tight scoping you get code bloat, test bloat and review overhead.</li>
          <li><strong>Full local setups are mostly unnecessary</strong> for well-scoped builds, and cost hours.</li>
        </ul>

        <h2 id="changed">What changed</h2>
        <p>The streams, owners and four-week plans were live within a week of the decision. 83% of everyday stories are now owned independently by designers, and the research loop runs on its own: monthly NPS analysis, five conversations a month with low-scoring customers, quarterly ticket themes, and at least ten user tests per flow.</p>
        <div className="quotes two mt-7">
          <Quote text="We didn't have proper agendas before. Now every weekly meeting has purpose and clarity." name="Ranjan Pai" role="Designer on the team" />
          <Quote text="He enabled me to move from IC work to leading pods. That space to grow was created by him." name="Utkarsh Bhandari" role="Designer on the team" />
        </div>

        <h2 id="not-yet">What didn&rsquo;t work yet</h2>
        <p>Builder OS first read to leadership as activity without an outcome. &ldquo;We launched it&rdquo; isn&rsquo;t a result; &ldquo;it cut workflow time by X%&rdquo; is. That taught me to frame every initiative by its outcome from day one.</p>
        <p>The ladder also got pushback. Some designers felt it made the job &ldquo;basically a PM role.&rdquo; That was partly the point, since the gap between PM and designer was costing us. But it showed I needed to explain what designers get back, not just what they&rsquo;re asked to own.</p>
        <p>And the honest gap: the streams, the ladder and the baseline rule are running, but their outcomes aren&rsquo;t yet measured as a system. Next I want to know how many designers moved up a rung and on what evidence, and whether simplification releases show up in support-ticket volume.</p>
      </Doc>
      <Pager prev={['A design system is an organizational decision system', '/work/design-system']} next={['Earlier work', '/work/earlier']} />
    </>
  )
}
