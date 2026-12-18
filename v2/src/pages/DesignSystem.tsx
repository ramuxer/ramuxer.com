import { Decision, Doc, Flow, Label, Ledger, PageHead, Pager, Table } from '../components/ui'
import { useTitle } from '../components/useTitle'

export default function DesignSystem() {
  useTitle('Design system case study · RK')
  return (
    <>
      <title>A design system is an organizational decision system · RK</title>
      <PageHead
        crumb={['Work', '/work']}
        eyebrow="Case study · Design system · Sprinto 2025–26"
        title="A design system is an organizational decision system"
        lede="You can't build an AI-native product on an inconsistent platform. Before the intelligence came the foundations, and the rules about who decides what."
      />
      <section id="results" aria-label="Results">
        <div className="wrap">
        <Ledger
          compact
          rows={[
            { num: '92%', what: 'V5 design-system coverage against a 90% target.', label: 'shipped' },
            { num: '51+', what: 'NeoGrid components, on a shared token architecture.', label: 'shipped' },
            { num: '25%', what: 'Faster implementation at Sprinto with NeoGrid.', label: 'measured' },
            { num: '7 → 3', what: 'Tabs in the People area after the information-architecture rebuild.', label: 'shipped' },
            { num: '143 / 36,200', what: 'Legacy components and instances audited before migration.', small: '40 components, about 15,000 instances, migrated by July 2025.', label: 'measured' },
            { num: '500+', what: 'Design-system support threads resolved in a quarter.', small: 'With a first response in under 24 hours.', label: 'measured' },
            { num: '−20%', what: 'Engineering tickets for UI inconsistencies.', small: 'A design QA checklist contributed to the drop.', label: 'measured' },
          ]}
        />
        </div>
      </section>
      <Doc
        meta={[
          ['Role', 'Set the direction and governance; a designer on the team owns day-to-day system work'],
          ['Layers', 'Constitution, NeoGrid, RedPill, Datum, Forge'],
          ['When', '2025–26'],
          ['Stream', 'Simplification and design systems'],
        ]}
        toc={[
          ['problem', 'The real problem'],
          ['stack', 'The stack'],
          ['inside', 'Inside each layer'],
          ['decisions', 'Three decisions'],
          ['changed', 'What changed'],
          ['not-yet', 'What didn’t work yet'],
        ]}
      >
        <h2 id="problem">The real problem</h2>
        <p>NPS analysis, support tickets, customer calls and session recordings all said the same three things.</p>
        <ul>
          <li><strong>The product&rsquo;s strength was invisible.</strong> Sprinto&rsquo;s monitoring and GRC model was genuinely advanced, but customers couldn&rsquo;t see how risk, policy, monitoring and evidence connected.</li>
          <li><strong>It didn&rsquo;t look enterprise-ready.</strong> Against much older platforms, our answer couldn&rsquo;t be more flexibility. It had to look and work simpler while solving the harder case.</li>
          <li><strong>UX problems were information-architecture problems.</strong> The People area alone had seven tabs, row clicks that behaved differently from button clicks, and drawers stacking on drawers. Not bugs. Design debt.</li>
        </ul>
        <p>Underneath sat a second problem. Most design-system arguments look like taste and are actually about jurisdiction. Two designers disagree about a button colour. Neither is wrong. What&rsquo;s missing is a rule about which layer gets to decide.</p>

        <h2 id="stack">The stack</h2>
        <p>Five layers, each with a clear job and an honest status.</p>
        <Table
          head={['Layer', 'What it decides', 'Status']}
          rows={[
            ['Constitution', 'Which layer decides what, and the order for settling conflicts', <>Written, version 0.1 <Label kind="progress" /></>],
            ['NeoGrid', 'Tokens, components and accessibility contracts', <>92% coverage <Label kind="shipped" /></>],
            ['RedPill', 'How people do complex work, including agentic patterns', <>Framework written, prototype built <Label kind="progress" /></>],
            ['Datum', 'Proves the architecture in code before asking a team to adopt it', <>Reference build, not shipped <Label kind="progress" /></>],
            ['Forge', 'Where ideas get tested without leaking into the system', <>Defined, nothing shipped <Label kind="target" /></>],
          ]}
        />
        <p>One rule governs all of it: <strong>a lower layer may specialise a higher layer, but must never silently contradict it.</strong> The word doing the work is &ldquo;silently.&rdquo; Contradiction is how systems evolve. Contradiction without a marked, reasoned deviation is how they rot.</p>

        <h2 id="inside">Inside each layer</h2>
        <p>What each layer contains today. These are counts of what is written or built, not outcomes.</p>
        <Table
          head={['Layer', 'What exists', 'Status']}
          rows={[
            ['Constitution', 'Fourteen sections. One sets the order for settling conflicts; one separates primitive colour from semantic colour.', <Label kind="progress" />],
            ['NeoGrid', 'A 17-point component contract, and five recorded design decisions behind it.', <Label kind="progress" />],
            ['RedPill', 'Eight principles, a 16-point pattern anatomy, five automation classes, and a React prototype with a Monitors surface.', <Label kind="progress" />],
            ['Datum', 'A monorepo with packages for tokens, UI, registry, CLI, generative UI and a lint plugin, plus a docs app. Eleven components in the registry.', <Label kind="progress" />],
            ['Forge', 'A 17-object model and four promotion gates: explore, validate, standardise, componentise. One decision on it is still only proposed.', <Label kind="target" />],
          ]}
        />

        <h2 id="decisions">Three decisions</h2>
        <Decision n={1} title="Write down the order for settling conflicts" tradeoff="the brand team gives up some direct control, in exchange for a rebrand that the product can survive.">
          <p>The Constitution ranks five things: safety and accessibility, then usability, then consistency, then brand coherence, then local preference. With the order written down, &ldquo;what do we prefer?&rdquo; becomes &ldquo;which layer decides?&rdquo;, and that question has an answer.</p>
          <p>It comes with a companion rule: when a brand expression weakens usability, translate the brand&rsquo;s intent instead of copying its visual treatment. Brand colours enter the system as raw values only. Product behaviour resolves through meaning-based tokens, so brand presence is never a reason to colour an interactive element.</p>
        </Decision>
        <Decision n={2} title="Specify AI UX as behaviour, not a visual style" tradeoff="slower pattern work, and some exciting demos ruled out. We refused the sparkle, the glow and the magic button.">
          <p>For a compliance product, trust is the product. So RedPill defines how an agentic action behaves across nine stages, and the four marked ones are where trust is decided:</p>
          <Flow />
          <p>Every AI surface also declares one of five automation classes (informational, suggested, auto-executable, approval-required or blocked), and the class decides the interface. Every pattern must document its trust model: evidence, source, timestamp, confidence, history and whether it can be undone.</p>
        </Decision>
        <Decision n={3} title="Prove the architecture in code before proposing it" tradeoff="time spent building something that isn't the shipped product. A proposal can be argued with. A failing build can't.">
          <p>Datum is a reference build of the architecture I&rsquo;m proposing for NeoGrid. One file per component generates five artifacts: the registry entry, the human docs, the docs for AI agents, the contract for UI an agent assembles live, and the tool manifest. The build fails on drift, on raw colour values, and on text that fails contrast. It is a working reference implementation, not yet publicly published.</p>
          <p>Next to it, Forge was designed together with its containment. An internal design studio tends to grow a second, undocumented design language. Four promotion gates, each defaulting to no, stop that from happening.</p>
        </Decision>

        <h2 id="changed">What changed</h2>
        <p>NeoGrid reached 92% coverage against a 90% target, with 51+ components and a 25% faster implementation time. 12+ AI patterns now live in the system as components, not conventions. And the People area was rebuilt around one rule: reduce the number of decisions a user has to make.</p>
        <Table
          head={['Area', 'Before', 'After']}
          rows={[
            ['Navigation', '7 tabs in one area', '3 tabs'],
            ['Editing', 'Drawers stacking on drawers', 'One template modal for every edit'],
            ['Bulk work', 'Row by row only', 'Bulk actions in tables'],
            ['Monitors', 'Scattered across the area', 'Consolidated into member detail'],
            ['Support', 'Recurring tickets', 'Tickets resolved without code changes'],
          ]}
        />

        <h2 id="not-yet">What didn&rsquo;t work yet</h2>
        <p>Coverage is not the same as reuse. The real test is whether an independent team can apply a pattern in a second workflow without us in the room. That review runs in January 2027.</p>
        <p>The Constitution has the same gap. A constitution with no record of settling a real dispute is a PDF. The measurement that matters next is the first time its conflict order settles an argument in one meeting instead of three.</p>
        <p>Datum&rsquo;s registry is not published, and one Forge decision is still a proposal. Neither counts as shipped until that changes.</p>
      </Doc>
      <Pager prev={['Conversation as the control plane', '/work/ask-ai']} next={['Designing a design org that works without me in the room', '/work/design-org']} />
    </>
  )
}
