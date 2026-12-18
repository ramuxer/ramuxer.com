import type { ReactNode } from 'react'
// The five earlier Sprinto case studies, retold in the decision-led format (2026-12).
// Every sentence, figure and label is carried over from the previous pages (pages/Flagship, Sprintox, AskAi, DesignSystem, DesignOrg).
// Clips are reused from the 2026 kits only where the work overlaps (NeoGrid, Forge, Phoenix's Sprinto AI); the rest are marked placeholders.
import { Link } from 'react-router-dom'
import { Stack } from './components/diagrams'
import { Flow, Label, Ledger, Quote, Table, Todo } from './components/ui'
import { LadderTable, StreamsTable } from './pages/shared'
import type { CaseStudyData, Clip } from './studies'
import { AskAiActions, AskAiRecord, AskAiTwoRecords, BuilderOsFix, BuilderOsFlow, ComplianceState, PeopleBeforeAfter, ReviewableAi, SprintoxSetup, StreamsBoard } from './components/concepts'

// A concept sketch stands in where there's no screenshot yet. It's drawn from the page's own facts and captioned as a sketch.
const sk = (what: string, sketch: ReactNode, caption: string): Clip => ({ kind: 'concept', src: '', sketch, alt: `Concept sketch: ${what}`, title: 'Concept sketch', caption: ['Concept sketch.', `${caption} Drawn for this page, not a product screenshot.`] })

export const flagshipStudy: CaseStudyData = {
  slug: 'flagship',
  to: '/work/three-streams-and-a-stack',
  kicker: 'Flagship case study · Sprinto 2024–26',
  title: 'Three streams and a stack',
  lede: 'A design org and a design system are the same argument at two altitudes. Both are about where a decision is allowed to be made. This is how I built both at Sprinto, and what isn’t proven yet.',
  role: 'Head of Product Design. Designed and ran the operating model; set the direction and governance of the stack',
  team: '12 designers at peak, 8 in 2026, across three streams',
  when: '2024–26',
  stack: 'Partners: Head of Product, engineering managers, CX',
  figures: [
    { num: '8 / 3', what: 'designers, across three streams with different mandates', label: 'shipped' },
    { num: '83%', what: 'of everyday stories owned independently by designers', label: 'measured' },
    { num: '92%', what: 'design-system coverage against a 90% target', label: 'shipped' },
  ],
  hero: { kind: 'video', from: 'neogrid', src: '01-find-a-part.mp4', poster: '01-find-a-part.jpg', title: 'NeoGrid · the material layer', alt: 'On the NeoGrid docs site, opening Jump to a page, typing Action gate and landing on the Action gate page', caption: ['NeoGrid, the second layer of the stack.', 'Every part has its own page and a live demo.'] },
  chapters: [
    {
      id: 'brief',
      nav: 'The brief',
      kicker: 'The brief',
      decision: 'An ownership problem, not an execution problem',
      body: [
        'Design didn’t have an execution problem. It had an ownership and visibility problem. Partners in product and engineering saw a team delivering tasks rather than owning outcomes.',
        'The design system had the same problem in a different form. Most design-system arguments look like taste and are actually about jurisdiction. Two designers disagree about a button colour. Neither is wrong. What’s missing is a rule about which layer gets to decide.',
        'So I treated both as one piece of work: decide who owns which question, write it down, and make the answer checkable.',
      ],
    },
    {
      id: 'streams',
      nav: 'Three streams',
      decision: 'Run three streams with different definitions of good',
      body: [
        'A team that ships fast and a team that builds foundations can’t be held to one bar without one of them quietly losing. So the streams aren’t specialisms. They’re different mandates, and they’re meant to pull against each other.',
        'Each stream has a written brief. The part that matters most is the section on what the stream gets back from leadership. A brief that only assigns obligations is a task list.',
      ],
      content: <StreamsTable />,
      clips: [sk('the planning board, one column per stream with its brief', <StreamsBoard />, 'Three streams, each with a mandate, a bar and what it gets back from leadership.')],
    },
    {
      id: 'ladder',
      nav: 'The ladder',
      decision: 'Level people by the question they own',
      body: ['Most levelling frameworks describe craft quality, which nobody can disprove in a review. This ladder describes the scope of the question you’re trusted to answer, which you can observe. Each rung contains the one below it.'],
      content: <LadderTable />,
    },
    {
      id: 'measurement',
      nav: 'Measurement',
      decision: 'Ask what changed because of this work',
      body: [
        'That question is asked of every initiative. To make it answerable, three things are required before significant work begins: what metric will move, what’s the baseline today, and how will we measure it. Ask for a baseline after launch and you get an argument. Ask during scoping and you get a number.',
      ],
    },
    {
      id: 'stack',
      nav: 'The stack',
      decision: 'Let a lower layer specialise, never silently contradict',
      body: [
        'Four layers, each with a clear job and an honest status.',
        'The word doing the work in that rule is “silently.” Contradiction is how systems evolve. Contradiction without a marked, reasoned deviation is how they rot.',
      ],
      content: <Stack />,
      clips: [
        { kind: 'video', from: 'neogrid', src: '06-dark-theme.mp4', poster: '06-dark-theme.jpg', title: 'NeoGrid · tokens', alt: 'Switching the NeoGrid docs site to dark theme on the Workflow run page', caption: ['The material layer.', 'One switch, the same tokens. From the NeoGrid case study.'] },
        { kind: 'video', from: 'forge', src: 'c3-challenge.mp4', poster: 'c3-challenge.jpg', title: 'Forge · the lab', alt: 'Clicking Challenge my solution in Forge Studio; Forge AI returns a critique naming an assumption and a risk', caption: ['The lab layer.', 'Ideas get argued with before they reach the system. From the Forge case study.'] },
      ],
    },
    {
      id: 'ai',
      nav: 'The AI stance',
      decision: 'Specify AI as behaviour, not a visual style',
      body: ['For a compliance product, trust is the product. So AI UX is specified as behaviour, not as a visual style. An agentic action has nine stages, and the four marked ones are where trust is decided.'],
      content: (
        <>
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
        </>
      ),
    },
    {
      id: 'datum',
      nav: 'Datum',
      decision: 'Prove the architecture with a build, not a proposal',
      body: ['Datum is a reference build of the architecture I’m proposing for NeoGrid. A proposal can be argued with. A failing build can’t. It is a working reference implementation and is not yet publicly published.'],
      content: (
        <>
          <Ledger
            compact
            rows={[
              { num: '1 → 5', what: 'One source file per component, five generated outputs.', small: 'Registry entry, human docs, docs for AI agents, the contract for UI an agent assembles live, and the tool manifest.', label: 'progress' },
              { num: '11', what: 'Components in the registry.', label: 'progress' },
              { num: '4', what: 'Invariants the build enforces.', small: 'Including drift between source and outputs, raw style values, and text that fails AA contrast.', label: 'progress' },
            ]}
          />
          <Todo>confirm the exact wording of the four invariants. Three are named above; the fourth is missing.</Todo>
        </>
      ),
    },
  ],
  numbers: [
    { num: '8 / 3', what: 'Designers, across three streams with different mandates.', label: 'shipped' },
    { num: '83%', what: 'Of everyday stories owned independently by designers.', label: 'measured' },
    { num: '92%', what: 'Design-system coverage against a 90% target.', source: 'NeoGrid, the second layer of the stack.', label: 'shipped' },
    { num: '1 → 5', what: 'One source file per component generates five outputs in Datum.', source: 'A working reference implementation. Not yet publicly published.', label: 'progress' },
  ],
  lessons: [],
  notYet: (
    <>
      <p>
        The streams, the ladder and the baseline rule are running, but their outcomes aren’t yet measured as a system. Next I want to know how many designers moved up a rung and on what evidence, and whether
        simplification releases show up in support-ticket volume.
      </p>
      <p>Coverage is not the same as reuse. The real test of the stack is whether an independent team can apply a pattern in a second workflow without us in the room. That review runs in January 2027.</p>
      <p>
        Two layers are unproven. The Constitution has no record yet of settling a real dispute, and Forge is defined with nothing shipped. The detail is in <Link to="/work/design-system">the design-system case study</Link> and{' '}
        <Link to="/work/design-org">the design-org case study</Link>.
      </p>
      <Todo>the six carry-forward lessons from your “Three Streams and a Stack” document go here. I didn’t have their full text, so I haven’t written them.</Todo>
    </>
  ),
  colour: '#4A0F24',
}

export const sprintoxStudy: CaseStudyData = {
  slug: 'sprintox',
  to: '/work/sprintox',
  kicker: 'SprintoX · Sprinto 2025–26',
  title: 'Turning compliance from a checklist into a state',
  lede: 'Sprinto’s growth was capped by a human bottleneck: every small customer needed a technical account manager to walk them to audit readiness. SprintoX is the bet that the system can do that itself.',
  role: 'Design leadership: AI-first strategy, the end-to-end journey, and the pattern language',
  team: 'New products and AI stream',
  when: '2025–26',
  stack: 'Worked with product, GTM and R&D leadership',
  figures: [
    { num: '5–6 hrs → 40 min', what: 'technical account manager time per customer setup', label: 'shipped' },
    { num: '100%', what: 'of sub-25-employee onboardings run through SprintoX', label: 'shipped' },
    { num: '−50%', what: 'onboarding sessions in the pilot', label: 'measured' },
  ],
  hero: sk('the SprintoX setup flow working through the journey phases', <SprintoxSetup />, 'The system works through the journey and asks only when it needs you.'),
  chapters: [
    {
      id: 'problem',
      nav: 'The real problem',
      kicker: 'The real problem',
      decision: 'A services workflow wearing a product’s clothes',
      body: [
        'Compliance onboarding was a services workflow wearing a product’s clothes. Customers sat through several onboarding sessions led by a technical account manager. The product told them what to do, and people filled every gap in between.',
        'That model doesn’t scale to companies with under 100 people. It also can’t win against twenty-year-old enterprise GRC platforms on flexibility. They will always have more settings than we do.',
        'So the question changed. We stopped asking “which feature is missing?” and started asking, phase by phase across the journey: is this step necessary, does a person support it today, can it be self-serve, can it be autonomous?',
      ],
    },
    {
      id: 'state',
      nav: 'State, not tasks',
      decision: 'Reframe the product from task-driven to state-driven',
      body: ['The easy path was to add AI features to the existing flows. I pushed for a different frame instead: the product should hold a living compliance state and act on it. The question a customer cares about isn’t “what do I do next?” It’s “how audit-ready am I right now, and what has the system already done about it?”'],
      tradeoff: 'belief over completeness. We chose to ship one journey that feels autonomous rather than ten that feel assisted. That frame is now the narrative across product, GTM and R&D planning.',
      clips: [sk('a living compliance state instead of a task list', <ComplianceState />, 'A state the system keeps, not a to-do list.')],
    },
    {
      id: 'ladder',
      nav: 'Autonomy ladder',
      decision: 'Score every phase of the journey on an autonomy ladder',
      body: ['“Add AI” is not a roadmap. I mapped the full customer journey into phases and scored each one on how much the system could be trusted to do alone. Each row below is a bet, sequenced so trust is earned before it’s spent.'],
      content: (
        <Table
          head={['Journey phase', 'Where it was', 'Where it’s going']}
          rows={[
            ['Gap analysis', 'A person decides which policies, risks and controls apply', 'The system decides from the org setup. Already autonomous'],
            ['Integrations', 'An agent exists, but it’s slow and user-driven', 'Discovers and runs integrations in the background'],
            ['Setup: people, tech, process', 'People and tech solved; process still manual', 'The system decides the right setup for an SMB'],
            ['Fixing external gaps', 'The fix-it agent needs help per monitor type', 'Fixes most external gaps without the user noticing'],
            ['Fixing internal gaps', 'A TAM moves the customer to the main app', 'Tasks disappear; users see outcomes'],
            ['Audit prep', 'TAM-heavy, chasing evidence after the fact', 'An audit agent reviews evidence before the audit'],
            ['Auditor interaction', 'Manual responses, high coordination cost', 'The system handles most auditor queries'],
          ]}
        />
      ),
      tradeoff: 'autonomy over manual control, and opinionated flows over customisation. Some customers will want settings we deliberately left out.',
    },
    {
      id: 'quality',
      nav: 'Reviewable AI',
      decision: 'Make AI quality something you can review',
      body: [
        'I built the pattern language for the journey: explanation layers, confidence signals, controls to steer the agent, a way to refine its output, and a plain-language audit trail of what it did. Then I mapped which patterns each module needs.',
        'I also set the measurement frame, so “is the AI good?” became a question with numbers: how much output ships with a reason attached, how often people override it (a trust signal, not a failure), how accurate its predictions are, and how much time each workflow saves.',
      ],
      tradeoff: 'more design and instrumentation work up front, in exchange for being able to say when autonomy has been earned.',
      clips: [sk('an agent suggestion with a reason, a confidence signal, steer and refine controls and an audit trail', <ReviewableAi />, 'Reason, confidence, steer, refine and a trail, on every suggestion.')],
    },
    {
      id: 'changed',
      nav: 'What changed',
      kicker: 'What changed',
      decision: 'Setup in 40 minutes, not a day of someone’s time',
      body: [
        'Setup dropped from 5–6 hours of account-manager time to 40 minutes, and every onboarding for companies under 25 people now runs through SprintoX. The pilot halved onboarding sessions.',
        'AI is the product here, so the design work was deciding where it’s allowed to act alone. The system interrupts people only when its confidence drops. Everything else happens in the background and shows up as a state, not a to-do list.',
      ],
    },
  ],
  numbers: [
    { num: '5–6 hrs → 40 min', what: 'Technical account manager time per customer setup.', label: 'shipped' },
    { num: '100%', what: 'Of sub-25-employee onboardings run through SprintoX.', label: 'shipped' },
    { num: '−50%', what: 'Onboarding sessions in the pilot.', label: 'measured' },
    { num: '70%', what: 'Cut in setup time for companies under 25 people.', source: 'The next goal for the pilot segment.', label: 'target' },
  ],
  lessons: [{ title: 'Trade completeness for belief', text: 'The hard part wasn’t the AI. It was convincing an organisation to trade completeness for belief.' }],
  notYet:
    'Enterprise customers haven’t adopted it the way smaller ones have. The reasons are accuracy and trust: larger companies have messier setups, and a system that’s right most of the time isn’t good enough when the stakes are an audit you can fail. That gap now shapes what we build next.',
  colour: '#0D3B3A',
}

export const askAiStudy: CaseStudyData = {
  slug: 'ask-ai',
  to: '/work/ask-ai',
  kicker: 'Ask AI · Sprinto 2025–26',
  title: 'Conversation as the control plane',
  lede: 'Most B2B AI features are a chatbot bolted onto a dashboard. Ask AI is an action layer: it knows what you’re looking at, carries the context, and is reused across the product instead of rebuilt per page.',
  role: 'Directed the UX and the interaction model',
  team: 'Core product and AI streams',
  when: '2025–26',
  stack: '15+ product pages, one component · AI Security Questionnaire launched on Product Hunt',
  figures: [
    { num: '15+', what: 'product pages running the same entity-aware drawer', label: 'shipped' },
    { num: '12+', what: 'AI UX patterns folded into the design system, with guardrails', label: 'shipped' },
    { num: '4', what: 'entity agents in version one: staff, risks, vendors and trainings', label: 'progress' },
  ],
  hero: sk('the Ask AI drawer open beside a vendor record', <AskAiRecord />, 'The drawer opens on the record you’re looking at.'),
  chapters: [
    {
      id: 'problem',
      nav: 'The real problem',
      kicker: 'The real problem',
      decision: 'A chat box that demos well and rarely gets opened again',
      body: [
        'AI in B2B usually fails the same way. Users have to discover a feature, then work out what to say to it. The result is a chat box that demos well and rarely gets opened again.',
        'Sprinto also had a mess underneath: a different drawer on almost every page, and drawers stacking on top of drawers. Any AI layer built on that would inherit the mess.',
      ],
    },
    {
      id: 'no-blank',
      nav: 'No blank chat box',
      decision: 'No blank chat box',
      body: ['The drawer opens with a list of actions the system can actually perform on this record. Structure first, open questions second. People learn what it can do before they type anything.'],
      tradeoff: 'less of the “ask me anything” magic, in exchange for features people actually use. Open-endedness is a capability, not an interface.',
      clips: [sk('the drawer listing what it can do before you type', <AskAiActions />, 'What it can do comes first; the open question comes second.')],
    },
    {
      id: 'record',
      nav: 'Aware of the record',
      decision: 'Aware of the record, not the page',
      body: [
        'One component adapts to whatever object you’re looking at (staff, risks, vendors, trainings) instead of a custom drawer per screen. That’s why it reached 15+ pages without a redesign.',
        'Context is inherited, not asked for. Open it on the vendor page and it already knows which vendors are in scope. It acts; it doesn’t interrogate. Along the way we set a rule of one drawer at a time, which removed a whole class of “where am I?” bugs.',
      ],
      tradeoff: 'a harder component to design and govern, in exchange for one thing to maintain instead of fifteen.',
      clips: [sk('the same drawer on a staff record and a risk record', <AskAiTwoRecords />, 'One component, different records.')],
    },
    {
      id: 'test',
      nav: 'Test, don’t replace on faith',
      decision: 'Test it against the old way, don’t replace on faith',
      body: ['We rolled it out behind feature flags, with a fallback to the old drawers, so the new model was tested against the old one. Empty states stayed honest: with no staff imported yet, the drawer still opens and tells you to connect an identity provider first.'],
      tradeoff: 'a slower rollout and two systems running side by side for a while.',
    },
    {
      id: 'changed',
      nav: 'What changed',
      kicker: 'What changed',
      decision: 'Guardrails that ship with every pattern',
      body: [
        'The same action layer now runs on 15+ pages, and 12+ AI patterns live in the design system with their guardrails attached: where the answer came from, how confident it is, and how to get out. If conversation is the control plane, the product also stops being tied to its own screens. The same actions can be called from the app, from Slack, or from an AI assistant.',
        'The bar I set: not impressive, just useful. An AI feature earns its place when it removes a navigation step, not when it demos well.',
      ],
      clips: [
        { kind: 'video', from: 'phoenix', src: '05-ai-answer.mp4', poster: '05-ai-answer.jpg', title: 'Sprinto AI · Phoenix prototype', alt: 'Typing Show my failing controls to Sprinto AI and getting a table of the 2 failing controls, with what it read', caption: ['Where the answer came from.', 'The same guardrail in the Phoenix prototype: it says what it read.'] },
        { kind: 'video', from: 'phoenix', src: '07-you-decide.mp4', poster: '07-you-decide.jpg', title: 'Sprinto AI · Phoenix prototype', alt: 'Choosing approve and reject, writing a reason for each, pressing Record 2 answers; both exceptions are decided', caption: ['A way out, and a person decides.', 'From the Phoenix prototype, not the shipped Ask AI.'] },
      ],
    },
  ],
  numbers: [
    { num: '15+', what: 'Product pages running the same entity-aware drawer.', label: 'shipped' },
    { num: '12+', what: 'AI UX patterns folded into the design system, with guardrails.', label: 'shipped' },
    { num: '4', what: 'Entity agents in version one: staff, risks, vendors and trainings.', label: 'progress' },
    { num: '≥90%', what: 'Of AI outputs shipped with a visible reason.', source: 'The standard every Ask AI surface is held to.', label: 'target' },
  ],
  lessons: [],
  notYet:
    'The quality of the output is still in progress. Some answers aren’t good enough yet, and in compliance a confident wrong answer costs more than no answer. So we treat quality as a measured thing: how much output ships with a reason (the standard is at least 90%), how often people override it, and whether the action actually saved a step. Each round, we change what those numbers point at.',
  colour: '#1B2557',
}

export const designSystemStudy: CaseStudyData = {
  slug: 'design-system',
  to: '/work/design-system',
  kicker: 'Design system · Sprinto 2025–26',
  title: 'A design system is an organizational decision system',
  lede: 'You can’t build an AI-native product on an inconsistent platform. Before the intelligence came the foundations, and the rules about who decides what.',
  role: 'Set the direction and governance; a designer on the team owns day-to-day system work',
  team: 'Simplification and design systems stream',
  when: '2025–26',
  stack: 'Constitution · NeoGrid · RedPill · Datum · Forge',
  figures: [
    { num: '92%', what: 'V5 design-system coverage against a 90% target', label: 'shipped' },
    { num: '25%', what: 'faster implementation at Sprinto with NeoGrid', label: 'measured' },
    { num: '7 → 3', what: 'tabs in the People area after the information-architecture rebuild', label: 'shipped' },
  ],
  hero: { kind: 'video', from: 'neogrid', src: '01-find-a-part.mp4', poster: '01-find-a-part.jpg', title: 'NeoGrid · docs', alt: 'On the NeoGrid docs site, opening Jump to a page, typing Action gate and landing on the Action gate page', caption: ['NeoGrid, the material layer.', 'Type a part’s name, land on its page with a live demo. From the NeoGrid case study.'] },
  chapters: [
    {
      id: 'problem',
      nav: 'The real problem',
      kicker: 'The real problem',
      decision: 'The product’s strength was invisible',
      body: ['NPS analysis, support tickets, customer calls and session recordings all said the same three things.'],
      content: (
        <>
          <ul className="cs-list">
            <li>
              <strong>The product’s strength was invisible.</strong> Sprinto’s monitoring and GRC model was genuinely advanced, but customers couldn’t see how risk, policy, monitoring and evidence connected.
            </li>
            <li>
              <strong>It didn’t look enterprise-ready.</strong> Against much older platforms, our answer couldn’t be more flexibility. It had to look and work simpler while solving the harder case.
            </li>
            <li>
              <strong>UX problems were information-architecture problems.</strong> The People area alone had seven tabs, row clicks that behaved differently from button clicks, and drawers stacking on drawers. Not bugs. Design debt.
            </li>
          </ul>
          <p>Underneath sat a second problem. Most design-system arguments look like taste and are actually about jurisdiction. Two designers disagree about a button colour. Neither is wrong. What’s missing is a rule about which layer gets to decide.</p>
        </>
      ),
    },
    {
      id: 'stack',
      nav: 'The stack',
      kicker: 'The stack',
      decision: 'Five layers, each with a clear job and an honest status',
      body: ['One rule governs all of it: a lower layer may specialise a higher layer, but must never silently contradict it. The word doing the work is “silently.” Contradiction is how systems evolve. Contradiction without a marked, reasoned deviation is how they rot.'],
      content: (
        <>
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
        </>
      ),
    },
    {
      id: 'conflicts',
      nav: 'Settling conflicts',
      decision: 'Write down the order for settling conflicts',
      body: [
        'The Constitution ranks five things: safety and accessibility, then usability, then consistency, then brand coherence, then local preference. With the order written down, “what do we prefer?” becomes “which layer decides?”, and that question has an answer.',
        'It comes with a companion rule: when a brand expression weakens usability, translate the brand’s intent instead of copying its visual treatment. Brand colours enter the system as raw values only. Product behaviour resolves through meaning-based tokens, so brand presence is never a reason to colour an interactive element.',
      ],
      tradeoff: 'the brand team gives up some direct control, in exchange for a rebrand that the product can survive.',
      clips: [{ kind: 'video', from: 'neogrid', src: '06-dark-theme.mp4', poster: '06-dark-theme.jpg', title: 'NeoGrid · tokens', alt: 'Switching the NeoGrid docs site to dark theme on the Workflow run page', caption: ['Meaning-based tokens.', 'One switch, the same tokens. From the NeoGrid case study.'] }],
    },
    {
      id: 'behaviour',
      nav: 'AI as behaviour',
      decision: 'Specify AI UX as behaviour, not a visual style',
      body: [
        'For a compliance product, trust is the product. So RedPill defines how an agentic action behaves across nine stages, and the four marked ones are where trust is decided.',
        'Every AI surface also declares one of five automation classes (informational, suggested, auto-executable, approval-required or blocked), and the class decides the interface. Every pattern must document its trust model: evidence, source, timestamp, confidence, history and whether it can be undone.',
      ],
      content: <Flow />,
      tradeoff: 'slower pattern work, and some exciting demos ruled out. We refused the sparkle, the glow and the magic button.',
      clips: [{ kind: 'video', from: 'neogrid', src: '03-action-gate.mp4', poster: '03-action-gate.jpg', title: 'NeoGrid · action gate', alt: 'Pressing Review and confirm opens the action gate; Publish version stays off until the I’ve read what this changes box is ticked, then publishing is recorded', caption: ['Approval-required, as a part.', 'The action gate from NeoGrid V3.1, still a hypothesis.'] }],
    },
    {
      id: 'code',
      nav: 'Prove it in code',
      decision: 'Prove the architecture in code before proposing it',
      body: [
        'Datum is a reference build of the architecture I’m proposing for NeoGrid. One file per component generates five artifacts: the registry entry, the human docs, the docs for AI agents, the contract for UI an agent assembles live, and the tool manifest. The build fails on drift, on raw colour values, and on text that fails contrast. It is a working reference implementation, not yet publicly published.',
        'Next to it, Forge was designed together with its containment. An internal design studio tends to grow a second, undocumented design language. Four promotion gates, each defaulting to no, stop that from happening.',
      ],
      tradeoff: 'time spent building something that isn’t the shipped product. A proposal can be argued with. A failing build can’t.',
      clips: [{ kind: 'video', from: 'forge', src: 'c3-challenge.mp4', poster: 'c3-challenge.jpg', title: 'Forge Studio', alt: 'Clicking Challenge my solution in Forge Studio; Forge AI returns a critique naming an assumption and a risk', caption: ['The lab, as a working prototype.', 'From the Forge case study, my proposal to Sprinto.'] }],
    },
    {
      id: 'changed',
      nav: 'What changed',
      kicker: 'What changed',
      decision: 'The People area, rebuilt around fewer decisions',
      body: ['NeoGrid reached 92% coverage against a 90% target, with 51+ components and a 25% faster implementation time. 12+ AI patterns now live in the system as components, not conventions. And the People area was rebuilt around one rule: reduce the number of decisions a user has to make.'],
      content: (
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
      ),
      clips: [sk('the People area before, with seven tabs and stacked drawers, and after, with three tabs and bulk actions', <PeopleBeforeAfter />, 'Seven tabs down to three.')],
    },
  ],
  numbers: [
    { num: '92%', what: 'V5 design-system coverage against a 90% target.', label: 'shipped' },
    { num: '51+', what: 'NeoGrid components, on a shared token architecture.', label: 'shipped' },
    { num: '25%', what: 'Faster implementation at Sprinto with NeoGrid.', label: 'measured' },
    { num: '7 → 3', what: 'Tabs in the People area after the information-architecture rebuild.', label: 'shipped' },
    { num: '143 / 36,200', what: 'Legacy components and instances audited before migration.', source: '40 components, about 15,000 instances, migrated by July 2025.', label: 'measured' },
    { num: '500+', what: 'Design-system support threads resolved in a quarter.', source: 'With a first response in under 24 hours.', label: 'measured' },
    { num: '−20%', what: 'Engineering tickets for UI inconsistencies.', source: 'A design QA checklist contributed to the drop.', label: 'measured' },
  ],
  lessons: [],
  notYet: (
    <>
      <p>Coverage is not the same as reuse. The real test is whether an independent team can apply a pattern in a second workflow without us in the room. That review runs in January 2027.</p>
      <p>The Constitution has the same gap. A constitution with no record of settling a real dispute is a PDF. The measurement that matters next is the first time its conflict order settles an argument in one meeting instead of three.</p>
      <p>Datum’s registry is not published, and one Forge decision is still a proposal. Neither counts as shipped until that changes.</p>
    </>
  ),
  colour: '#2B2F36',
}

export const designOrgStudy: CaseStudyData = {
  slug: 'design-org',
  to: '/work/design-org',
  kicker: 'Design org · Sprinto 2024–26',
  title: 'Designing a design org that works without me in the room',
  lede: 'I treat the design function like a product: it has users, a roadmap, a quality bar, and metrics it’s accountable for. Most of my leverage now comes from what the team can do without me.',
  role: 'Designed and ran the operating model; co-created and orchestrated Builder OS',
  team: '12 designers at peak, 8 in 2026, across three streams',
  when: '2024–26',
  stack: 'Partners: Head of Product, engineering managers, CX',
  figures: [
    { num: '6', what: 'pods, each with an owner and a measurable charter', label: 'shipped' },
    { num: '83%', what: 'of everyday stories owned independently by designers', label: 'measured' },
    { num: '4–5', what: 'small fixes shipped by designers in one week through Builder OS', label: 'measured' },
  ],
  hero: sk('Builder OS, from a request to a merged change', <BuilderOsFlow />, 'Builder OS: how a small fix gets from a designer to production.'),
  chapters: [
    {
      id: 'problem',
      nav: 'The real problem',
      kicker: 'The real problem',
      decision: 'Good work existed, but the company couldn’t see it',
      body: ['Design didn’t have an execution problem. It had an ownership and visibility problem. Partners in product and engineering saw a team delivering tasks rather than owning outcomes, and designers weren’t in enough customer conversations. Good work existed, but the rest of the company couldn’t see it.'],
    },
    {
      id: 'evidence',
      nav: 'Evidence first',
      decision: 'Gather evidence before changing anything',
      body: ['Before any calibration, I ran one-to-one retros with product and engineering leaders and asked what they needed from design. I acknowledged my own gaps in that process too. Then I wrote a response to each concern, with a named signal we’d watch for each one.'],
      tradeoff: 'a few weeks slower to start, in exchange for a plan the partners had already shaped.',
    },
    {
      id: 'streams',
      nav: 'Three streams',
      decision: 'Three streams with deliberately different definitions of good',
      body: [
        'A team that ships fast and a team that builds foundations can’t be held to one bar without one of them quietly losing. So the streams aren’t specialisms. They’re different mandates, and they’re meant to pull against each other.',
        'Each stream has a written brief. The part that matters most isn’t the mandate. It’s the section on what the stream gets back from leadership. A brief that only assigns obligations is a task list.',
      ],
      content: <StreamsTable />,
      tradeoff: 'designers in core product moved closer to their PMs, which gives up some design-org control for clearer accountability.',
    },
    {
      id: 'ladder',
      nav: 'The ladder',
      decision: 'Level people by the size of the question they own',
      body: ['Most levelling frameworks describe craft quality, which nobody can disprove in a review. This ladder describes the scope of the question you’re trusted to answer, which you can observe. Each rung contains the one below it.'],
      content: <LadderTable />,
      tradeoff: 'it’s uncomfortable on purpose. That discomfort is what makes it useful.',
    },
    {
      id: 'baseline',
      nav: 'Baseline first',
      decision: 'Ask for the baseline before the work, not after',
      body: [
        'The question every initiative has to answer is “what changed because of this work?” So before significant work begins, three answers are required: what metric will move, what’s the baseline today, and how will we measure it. Ask for a baseline after launch and you get an argument. Ask during scoping and you get a number.',
        'Simplification gets one more filter: will a customer or a CX teammate notice this changed, and feel relief? It rules out a surprising amount of work that’s genuinely better and genuinely invisible.',
      ],
    },
    {
      id: 'builder',
      nav: 'Builder OS',
      decision: 'Let designers and PMs ship with AI coding tools',
      body: ['Builder OS is an R&D initiative I co-created and orchestrated. It lets designers and PMs, not just engineers, ship features with AI coding tools. It included a GitHub agent for small fixes (copy, typography, mappings, regressions), the design system exposed inside the coding tool so builds use real components, and a repeatable builder workflow.'],
      clips: [sk('a small copy fix opened by a designer and merged', <BuilderOsFix />, 'An example of the kind of small fix designers ship.')],
    },
    {
      id: 'changed',
      nav: 'What changed',
      kicker: 'What changed',
      decision: 'Live within a week, and running on its own',
      body: ['The streams, owners and four-week plans were live within a week of the decision. 83% of everyday stories are now owned independently by designers, and the research loop runs on its own: monthly NPS analysis, five conversations a month with low-scoring customers, quarterly ticket themes, and at least ten user tests per flow.'],
      content: (
        <div className="quotes two">
          <Quote text="We didn't have proper agendas before. Now every weekly meeting has purpose and clarity." name="Ranjan Pai" role="Designer on the team" />
          <Quote text="He enabled me to move from IC work to leading pods. That space to grow was created by him." name="Utkarsh Bhandari" role="Designer on the team" />
        </div>
      ),
    },
  ],
  numbers: [
    { num: '8', what: 'Designers across three streams.', label: 'shipped' },
    { num: '6', what: 'Pods, each with an owner and a measurable charter.', source: 'Value Engineering, Zero Friction, ATP, SprintoX, Standardization, 0→1 Products.', label: 'shipped' },
    { num: '83%', what: 'Of everyday stories owned independently by designers.', label: 'measured' },
    { num: '20', what: 'Goals tracked weekly, each linked to customer evidence.', label: 'shipped' },
    { num: '4–5', what: 'Small fixes shipped by designers in one week through Builder OS.', source: 'With an engineering review loop of 30 minutes to a day.', label: 'measured' },
  ],
  lessons: [
    { title: 'Review cost goes up, not down', text: 'AI speeds up production and inflates documentation. The domain expert who has to read three times as much became the new bottleneck.' },
    { title: 'Traditional PRDs are the wrong format for AI', text: 'A flow of requirements, then plan, then tasks hallucinated far less.' },
    { title: 'Small features aren’t simple', text: 'Without tight scoping you get code bloat, test bloat and review overhead.' },
    { title: 'Full local setups are mostly unnecessary', text: 'For well-scoped builds they’re rarely needed, and they cost hours.' },
  ],
  notYet: (
    <>
      <p>Builder OS first read to leadership as activity without an outcome. “We launched it” isn’t a result; “it cut workflow time by X%” is. That taught me to frame every initiative by its outcome from day one.</p>
      <p>
        The ladder also got pushback. Some designers felt it made the job “basically a PM role.” That was partly the point, since the gap between PM and designer was costing us. But it showed I needed to explain
        what designers get back, not just what they’re asked to own.
      </p>
      <p>
        And the honest gap: the streams, the ladder and the baseline rule are running, but their outcomes aren’t yet measured as a system. Next I want to know how many designers moved up a rung and on what evidence,
        and whether simplification releases show up in support-ticket volume.
      </p>
    </>
  ),
  colour: '#4A3311',
}
