// Decision-led case studies (2026-12). One data object per case study, rendered by components/CaseStudy.tsx.
// Copy and figures come from RK's case-study kits (RK OS/case-studies-kit/<slug>/page-text.md and story.md).
// Keep every figure, its label and its source as written there. Never add a number that isn't in the kit.
import { createElement, type ReactNode } from 'react'
import { LazyAiStates, LazyForgeLoop, LazyPhoenixIa, LazyPhoenixRules } from './components/demos'
import type { Evidence } from './data'

export type Fig = { num: string; what: string; label: Evidence; source?: string }
export type Clip = {
  kind: 'video' | 'image' | 'placeholder'
  src: string // file name inside /cases/<slug>/ (for a placeholder: what the picture should show)
  from?: string // another case study's media folder, when a clip is reused
  poster?: string // video poster, same folder
  alt: string // what the clip or picture shows, for screen readers
  title?: string // small bar label on the browser frame
  caption: [string, string] // bold lead, then the rest
  phone?: boolean
}
export type Chapter = {
  id: string
  nav: string // short label for the chapter bar
  kicker?: string // set for a chapter that isn't a decision (the problem, what changed); it isn't numbered
  decision: string // the decision, as a headline
  body: string[]
  tradeoff?: string
  points?: { title: string; text: string; tradeoff?: string }[]
  figs?: Fig[]
  clips?: Clip[]
  content?: ReactNode // tables, diagrams and quotes kept from the older case studies
}
export type CaseStudyData = {
  slug: string
  to: string
  kicker: string
  title: string
  lede: string
  role: string
  team: string
  when: string
  stack: string
  figures: Fig[] // three, shown in the hero
  hero: Clip
  tour?: { src: string; poster: string; alt: string; beats: [string, number][]; note: string }
  chapters: Chapter[]
  phone?: Clip
  numbers: Fig[]
  lessons: { title: string; text: string }[]
  notYet: ReactNode
  sourceNote?: string
  colour: string // card colour on Home and Work
  cardShot?: string // poster used on the card
  cardProof?: string
}

const fact = (num: string, what: string, source: string): Fig => ({ num, what, label: 'research', source })
const proto = (num: string, what: string, source?: string): Fig => ({ num, what, label: 'prototype', source })

export const phoenix: CaseStudyData = {
  slug: 'phoenix',
  to: '/work/phoenix',
  kicker: 'AI systems · Sprinto 2026',
  title: 'Phoenix: a home that tells you what’s next',
  lede: 'We rebuilt how a compliance team starts its week, so there’s one place to see what changed, what needs you and what the AI did.',
  role: 'Principal product designer and design engineer',
  team: 'Just me, end to end',
  when: '21 Aug – 9 Dec 2026',
  stack: 'React · NeoGrid · AG-UI · Claude Code · Figma',
  figures: [
    proto('259 → 4', 'admin routes to destinations'),
    proto('61', 'versions in 16 weeks'),
    proto('19 / 19', 'Home actions pressed in a real browser, each landing where its label says'),
  ],
  hero: {
    kind: 'video',
    src: '01-home.mp4',
    poster: '01-home.jpg',
    title: 'Phoenix V61 · Home',
    alt: 'On Phoenix Home, opening Sprinto AI’s posture summary, then pressing 44 open tasks, which lands on the Tasks page',
    caption: ['Every figure in the summary opens its source.', 'Here, 44 open tasks opens Tasks.'],
  },
  tour: {
    src: 'phoenix-tour.mp4',
    poster: 'poster.jpg',
    alt: 'One-minute tour of Phoenix: Home, the next step, pending work, asking Sprinto AI, and approving its draft decisions',
    beats: [
      ['Home', 4],
      ['Next step', 13],
      ['Pending work', 18],
      ['Ask the AI', 29],
      ['You decide', 41],
    ],
    note: 'A Monday morning in the real prototype, recorded in the browser with nothing staged. Sample company and data from the prototype seed; all names are fictional.',
  },
  chapters: [
    {
      id: 'problem',
      nav: 'The problem',
      decision: 'Stop people building their own to-do list',
      body: [
        'The app had a module for every compliance domain, and your work was scattered across all of them. So people hand-filtered a dashboard into “what needs me”, and that’s where things broke.',
        'Before, you hunted across monitoring, workflow checks, tasks, findings, vendors, people, policies, risks, assets and audits: 259 routes. After, every page answers one of four questions: what needs me, what do we have, what proves it, and what are we deciding.',
      ],
      figs: [
        fact('41%', 'of customer-facing errors came from one hand-filtered dashboard', 'Sentry and calls'),
        fact('0.15', 'admin DAU/MAU: people come back weekly, not daily', 'Mixpanel'),
        fact('~230', 'calls boil down to “what does the system want from me?”', 'Fireflies calls'),
        fact('~240', 'calls trace audit trouble to stale syncs', 'Fireflies calls'),
        fact('8', 'separate ways to “ask people to decide by a date”', 'system reference'),
        fact('33% → 27%', 'access review completion, sliding', 'behaviour study'),
      ],
    },
    {
      id: 'changed',
      nav: 'What we changed',
      decision: 'One record model underneath, one Home on top',
      body: [
        'Underneath, one shared model of every record: your systems feed one record contract, one registry of nine kinds, and capability records for controls, risks and decisions. On top, a Home that leads with what changed and the single next step.',
        'Six design decisions carry it. Each one has a cost, and the cost is written down next to it.',
      ],
      content: createElement(LazyPhoenixIa),
      points: [
        { title: 'Four destinations', text: 'Every page answers one of four questions. The rest is a filter or ⌘K away.', tradeoff: 'Teams lose “their” module by name. Per-type record tabs give it back.' },
        { title: 'One record model', text: 'Record pages are generated from one capability matrix, so new types need no new screens.', tradeoff: 'One shared table has a slot budget: finite columns that mean different things per row.' },
        { title: 'AI that cites', text: 'Sentences are built from citable parts. A made-up number can’t be assembled.', tradeoff: 'Answers read a little less fluently.' },
        { title: 'Real agent events', text: 'Home is composed through AG-UI events, and every approval is a record.', tradeoff: 'The composer is deterministic for now, so every finding can be replayed.' },
        { title: 'Diff first', text: 'Nothing is written until you’ve seen what changes and pressed confirm.', tradeoff: 'One extra step on bulk edits.' },
        { title: 'Unknown is a state', text: '“Couldn’t check” never counts as passing or failing.', tradeoff: 'Honest numbers can look worse than one tidy percentage.' },
      ],
      clips: [
        { kind: 'video', src: '02-next-step.mp4', poster: '02-next-step.jpg', title: 'Next best step', alt: 'Pressing Open Vulnerability Management on the Next best step card, which opens that control’s page', caption: ['One next step.', 'It says why it comes first, and one click opens the control.'] },
        { kind: 'video', src: '03-pending.mp4', poster: '03-pending.jpg', title: 'Pending in Govern and Automate', alt: 'Pressing Open on 2 high risks open in Pending in Govern, which lands on the risks list filtered to high severity', caption: ['Pending work, with who has it.', '“2 high risks” opens exactly those two.'] },
      ],
    },
    {
      id: 'ai',
      nav: 'The AI and you',
      decision: 'Let the AI draft, and make a person decide',
      body: ['The AI shows what it read, drafts an answer, then stops. Nothing lands on the record until a person answers each decision and says why.'],
      content: createElement(LazyAiStates),
      clips: [
        { kind: 'video', src: '04-lands-filtered.mp4', poster: '04-lands-filtered.jpg', alt: 'Pressing Open on exceptions to decide, landing on the two pending exceptions, then pressing Show all', caption: ['It lands where it says.', '“2 exceptions to decide” opens exactly those two. Show all widens it.'] },
        { kind: 'video', src: '05-ai-answer.mp4', poster: '05-ai-answer.jpg', alt: 'Typing Show my failing controls to Sprinto AI and getting a table of the 2 failing controls, with what it read', caption: ['The AI shows its working.', 'It says what it read: control records, 2 matched.'] },
        { kind: 'video', src: '06-ai-drafts.mp4', poster: '06-ai-drafts.jpg', alt: 'Asking Sprinto AI to decide both pending exceptions; it reads them, drafts, and pauses with two decisions to answer', caption: ['The AI drafts, then stops.', 'The run pauses until a person answers each decision.'] },
        { kind: 'video', src: '07-you-decide.mp4', poster: '07-you-decide.jpg', alt: 'Choosing approve and reject, writing a reason for each, pressing Record 2 answers; both exceptions are decided', caption: ['You decide, on the record.', 'Approve one, reject one, say why, and both land on the record.'] },
      ],
    },
    {
      id: 'holds',
      nav: 'How it holds up',
      decision: 'Enforce the rules in code, then press every button',
      body: [
        'Each rule is enforced in code, not a style guide: five states per widget so nothing ever just goes blank, figures that only enter a sentence with their source attached, and a reassign that shows the diff before anything moves.',
        'Then every action got clicked and its landing page checked.',
      ],
      content: createElement(LazyPhoenixRules),
      figs: [
        proto('4,489', 'checks in the regression suite; the table suite still passes all 497 on V61'),
        proto('3,299', 'design-system checks pressed, 0 failed'),
        proto('388', 'Phoenix screens moved into Figma'),
        { num: '~855', what: 'customer and auditor calls behind the Home research', label: 'research' },
        proto('190 → 31', 'layout breaks across five screen widths, before and after the responsive layer'),
        proto('41 → 4', 'copied page types today, against 4 Phoenix destinations'),
      ],
    },
  ],
  phone: { kind: 'video', src: '08-home-mobile.mp4', poster: '08-home-mobile.jpg', phone: true, alt: 'Scrolling Phoenix Home on a phone, then tapping Open on exceptions to decide, which opens the two pending exceptions', caption: ['Same story on a phone.', 'Below 600 pixels the rail becomes a bottom bar and panels become full-width sheets.'] },
  numbers: [
    proto('259 → 4', 'admin routes to destinations'),
    proto('61', 'versions in 16 weeks, V1 on 21 Aug to V61 on 9 Dec'),
    proto('168 · 71', 'NeoGrid components and patterns, mirrored to Figma'),
    proto('19 / 19', 'Home actions pressed in a real browser'),
  ],
  lessons: [
    { title: 'Make the rule impossible to break', text: 'The fixes that lasted were built into the code. Rules that lived only in a guideline got forgotten the first time someone was in a hurry.' },
    { title: 'Press it, don’t just render it', text: 'A button that exists isn’t a button that works. Every action got clicked and its landing page checked.' },
    { title: '“Couldn’t check” is honest', text: 'Showing unknowns makes the number look worse, and that’s how people learn to trust it.' },
    { title: 'Keep every version', text: 'Sixty-one forks meant any decision could be replayed against the build that made it.' },
  ],
  notYet: 'Production adoption and task-time numbers aren’t in the project record yet. They get added when the shipped release reports them.',
  sourceNote: 'These figures come from the prototype programme: build, verification and research. They are not production results.',
  colour: '#4A0F24',
  cardShot: '01-home.jpg',
  cardProof: 'One Home that says what changed, what needs you and what the AI did. 259 routes became 4 destinations.',
}

export const neogrid: CaseStudyData = {
  slug: 'neogrid',
  to: '/work/neogrid',
  kicker: 'Design architecture · Sprinto 2026',
  title: 'NeoGrid: a kit that grew with the product',
  lede: 'New Phoenix screens kept needing parts that didn’t exist yet. So we built them once, in one shared kit, and gave each one a live demo you can press.',
  role: 'Principal product designer and design engineer',
  team: '4 designers, with engineers',
  when: '12 Oct – 4 Nov 2026 · V2.5.3 to V3.1',
  stack: 'React 18 · no build step · Brand Book 2.0',
  figures: [proto('96 → 168', 'components'), proto('37 → 71', 'patterns'), proto('23 days', '12 Oct to 4 Nov')],
  hero: { kind: 'video', src: '01-find-a-part.mp4', poster: '01-find-a-part.jpg', title: 'NeoGrid V3.1 · docs', alt: 'On the NeoGrid docs site, opening Jump to a page, typing Action gate and landing on the Action gate page', caption: ['Type a part’s name,', 'land on its page with a live demo.'] },
  tour: {
    src: 'neogrid-tour.mp4',
    poster: 'poster.jpg',
    alt: 'One-minute tour of the NeoGrid docs: the overview, finding a part by name, a workflow run, the action gate, reassigning work, a decision log and dark theme',
    beats: [
      ['The whole kit', 2.6],
      ['Find a part', 5.7],
      ['A workflow run', 15.1],
      ['The action gate', 21.6],
      ['Reassign', 31.8],
      ['Decision log', 44],
      ['Dark theme', 52.7],
    ],
    note: 'The real docs, recorded in the browser. Demo data is neutral: Person one, Reviewer A, Vendor B.',
  },
  chapters: [
    {
      id: 'grew',
      nav: 'How it grew',
      decision: 'Grow the kit one Phoenix release at a time',
      body: [
        'We didn’t plan 168 components up front. Each new Phoenix idea brought its own parts, and each NeoGrid version shipped with the Phoenix version that needed it.',
        'V2.6 finished what Phoenix V40 started and opened V41. V2.7 brought the map kit for V42, V2.8 the posture Home for V43, V2.9 the Phoenix screens for V48, V3.0 typed state where failure is a state for V52, and V3.1 workflows, runs and decisions for V54.',
      ],
      figs: [
        proto('96 · 37', 'components and patterns at V2.5.3, 12 Oct'),
        proto('124 · 45', 'at V2.6, 16 Oct'),
        proto('150 · 60', 'at V2.9, 24 Oct'),
        proto('168 · 71', 'at V3.1, 4 Nov'),
        proto('+72', 'components in 23 days, each with a live demo'),
      ],
    },
    {
      id: 'inside',
      nav: 'What’s inside',
      decision: 'One brand, one file of tokens, no build step',
      body: [
        'A few tags, and everything is on window.NG, styled by the Brand Book. No Node, no bundler: Phoenix loads it this way.',
        'Every colour has one job. Mulberry is the one main button. Sail is selected, links and focus. Melrose is AI, and only AI. Icy neutrals are everything else. Instrument Sans for headings, Inter for every label, table and sentence, and all 151 icons of Streamline Solar.',
      ],
    },
    {
      id: 'workflow',
      nav: 'The workflow parts',
      decision: 'Build the parts for work that needs a person',
      body: ['V3.1 added nine components and five patterns for runs, approvals and reviews, each pressed for real.'],
      clips: [
        { kind: 'video', src: '02-workflow-run.mp4', poster: '02-workflow-run.jpg', alt: 'The Workflow run pattern: the path so far is highlighted, then Before this can be done', caption: ['Workflow run.', 'The path so far, and what done needs. Nobody declares done.'] },
        { kind: 'video', src: '03-action-gate.mp4', poster: '03-action-gate.jpg', alt: 'Pressing Review and confirm opens the action gate; Publish version stays off until the I’ve read what this changes box is ticked, then publishing is recorded', caption: ['Action gate (hypothesis).', 'Confirm stays off until you’ve read what it changes.'] },
        { kind: 'video', src: '04-reassign.mp4', poster: '04-reassign.jpg', alt: 'Reassign: choosing Person one and This run and future runs shows a preview, 1 item moves and 1 stays because it is already answered; pressing Move 1 confirms', caption: ['Reassign.', 'A preview of what moves and what stays.'] },
        { kind: 'video', src: '05-decision-log.mp4', poster: '05-decision-log.jpg', alt: 'A campaign’s decision log: pressing Keep on one row and Revoke on another locks both rows as decided', caption: ['Decision log.', 'One row per decision. Decided rows lock.'] },
        { kind: 'video', src: '06-dark-theme.mp4', poster: '06-dark-theme.jpg', alt: 'Switching the docs site to dark theme on the Workflow run page', caption: ['Light and dark.', 'One switch, the same tokens.'] },
      ],
    },
  ],
  phone: { kind: 'video', src: '07-phone.mp4', poster: '07-phone.jpg', phone: true, alt: 'On a phone, opening the docs navigation, tapping Workflow run and scrolling to Before this can be done', caption: ['And on a phone.', 'The docs reflow to 390 pixels. The V3.1 parts follow their container, not the screen.'] },
  numbers: [
    proto('168', 'components, each with a live demo'),
    proto('71', 'patterns built only from them'),
    proto('9 + 5', 'components and patterns added in V3.1 for workflows'),
    proto('3,299', 'design-system checks pressed, 0 failed'),
    proto('0', 'build steps'),
  ],
  lessons: [
    { title: 'Name the trap, then check for it', text: 'A shared Babel helper corrupted props across files. Now the checks fail on it.' },
    { title: 'Approval is not a gate', text: 'Approval says it’s right. The gate confirms what it changes.' },
    { title: 'Say what isn’t done', text: 'Every part is marked Built, Partial or Not built, with the reason.' },
  ],
  notYet: 'The V3.1 parts have no approved Figma frame yet. The action gate and “Accountable apart from Answering” are hypotheses until they’re tested with people.',
  sourceNote: 'Prototype measures, not production.',
  colour: '#0D3B3A',
  cardShot: '01-find-a-part.jpg',
  cardProof: 'The design system under Phoenix grew from 96 to 168 components in 23 days, one release at a time, with no build step.',
}

export const forge: CaseStudyData = {
  slug: 'forge',
  to: '/work/forge',
  kicker: 'Research operations · My proposal to Sprinto, 2026',
  title: 'Forge Studio: forge it before we build it',
  lede: 'An idea used to take weeks to become something you could click. Here it takes an afternoon, and it comes back with evidence.',
  role: 'Idea, design and build',
  team: 'My own initiative, pitched to Sprinto',
  when: 'Aug 2026',
  stack: 'Vanilla JS · Sprinto brand · Claude',
  figures: [proto('3', 'builds against one hypothesis'), proto('10', 'test sessions behind the scores'), proto('1', 'decision, with its reasoning kept')],
  hero: { kind: 'video', src: 'c1-experiment.mp4', poster: 'c1-experiment.jpg', title: 'Home → Experiment', alt: 'Clicking the Simplify Access Review Setup card on the Forge home screen opens the experiment, showing its problem, hypothesis and three builds', caption: ['Everything in one place.', 'Problem, hypothesis, builds, signals, decision.'] },
  tour: {
    src: 'forge-tour.mp4',
    poster: 'poster.jpg',
    alt: 'One-minute tour of Forge Studio: opening an experiment, comparing three builds, asking Forge AI to challenge a build and applying the fix, previewing with incomplete data, reading the validation results, and recording a Proceed decision',
    beats: [
      ['Experiment', 1.2],
      ['Compare', 8.5],
      ['Editor', 13.6],
      ['Challenge', 17.4],
      ['Preview', 28.1],
      ['Evidence', 50.6],
      ['Decision', 55],
    ],
    note: 'The working prototype, recorded in a browser with nothing staged. The Access Review experiment inside it runs on example data.',
  },
  chapters: [
    {
      id: 'problem',
      nav: 'The problem',
      decision: 'Replace the design queue with an afternoon of evidence',
      body: [
        'Good ideas waited weeks for a picture. Everything had to go through a document, a meeting and a design request before anyone could tell whether the idea was any good, and then it was judged on opinions in a review.',
        'In Forge, an idea moves through six steps in an afternoon: context, hypothesis, build, simulate, validate and decide.',
      ],
      content: createElement(LazyForgeLoop),
    },
    {
      id: 'builds',
      nav: 'Three builds',
      decision: 'Try three honest attempts, not one favourite',
      body: ['An experiment holds the problem, the hypothesis and every direction tried against it, so nothing gets argued from memory. For Access Review setup: A, guided setup, four steps one at a time. B, AI-assisted, describe the review and edit what it generates. C, a single page with everything visible at once.'],
      figs: [proto('83%', 'finished Build A, guided setup · 6 sessions'), proto('100%', 'finished Build B, AI-assisted · 4 sessions'), { num: 'Untested', what: 'Build C, single page, is still a draft', label: 'progress' }],
      clips: [
        { kind: 'video', src: 'c2-compare.mp4', poster: 'c2-compare.jpg', title: 'Compare builds', alt: 'Opening Compare shows the three builds side by side with approach, effort, strengths, risks, validation scores and signals', caption: ['Side by side, not slide by slide.', 'Effort, risks, scores, signals.'] },
        { kind: 'image', src: 's4-compare.jpg', title: 'Forge · Compare', alt: 'The Compare screen: three builds in columns with rows for core approach, user effort, strengths, risks, validation and signals, and an AI recommendation underneath', caption: ['The AI picks one and says why.', 'You can disagree: it’s a row in the table, not a verdict.'] },
      ],
    },
    {
      id: 'argue',
      nav: 'The AI that argues',
      decision: 'Make the AI challenge the design, not generate it',
      body: ['The useful part isn’t generating screens. It’s the thing that reads your prototype and tells you what you’ve quietly assumed. It always looks for six things: the assumption, the risk, the missing state, the edge case, a fix, and a question to ask real people.'],
      clips: [
        { kind: 'image', src: 's3-editor.jpg', title: 'Forge · Build Editor', alt: 'The three-panel Build Editor: screens and states on the left, the live prototype in the middle, and Forge AI’s critique on the right listing assumption, risk, missing state, edge case, recommendation and a validation question', caption: ['The signature move.', 'Six things it always looks for, next to the live prototype.'] },
        { kind: 'video', src: 'c3-challenge.mp4', poster: 'c3-challenge.jpg', title: 'Ask it', alt: 'Clicking Challenge my solution; Forge AI thinks, then returns a critique naming the assumption that users trust generated rules and the risk that exclusions are never explained', caption: ['It doesn’t agree with you.', '“Users trust automatically generated review rules.” Do they?'] },
        { kind: 'video', src: 'c4-apply.mp4', poster: 'c4-apply.jpg', title: 'Apply the fix', alt: 'Clicking Apply recommendation adds a new Review configuration screen to the build, marked NEW in the left rail, with a note explaining what changed and why', caption: ['One click builds the fix.', 'A new screen appears, with what changed and why, and an undo.'] },
      ],
    },
    {
      id: 'real',
      nav: 'Try it for real',
      decision: 'Test under messy conditions before anyone builds it',
      body: ['Preview drops the editor and runs the thing as a chosen persona, under conditions you pick, including the messy ones.'],
      clips: [
        { kind: 'video', src: 'c5-generate.mp4', poster: 'c5-generate.jpg', title: 'Describe it', alt: 'In preview, adding the suggestion everyone except contractors and pressing Generate configuration; the app shows a loading state then the generated scope, population, reviewers and rules', caption: ['Type what you want.', 'It generates the setup.'] },
        { kind: 'video', src: 'c6-edge.mp4', poster: 'c6-edge.jpg', title: 'Break it on purpose', alt: 'Switching the scenario to Incomplete employee data; an amber warning appears saying employee type is missing for twelve members', caption: ['Switch the conditions.', 'Missing data for 12 people: now what?'] },
        { kind: 'video', src: 'c7-review.mp4', poster: 'c7-review.jpg', title: 'Make the call', alt: 'On the review configuration step, choosing to exclude the unmapped members enables Approve and activate, and the review goes live', caption: ['The edge case has an answer.', 'Decide, then it goes live.'] },
      ],
    },
    {
      id: 'decide',
      nav: 'Evidence to decision',
      decision: 'End every experiment in a decision, not a deck',
      body: ['Sessions come back as structured signals: quotes, observations, stakeholder notes and AI critique, each tied to a build. Then somebody picks proceed, iterate, reject or park, and the reasoning is kept.'],
      clips: [
        { kind: 'image', src: 's2-experiment.jpg', title: 'Forge · Validation results', alt: 'The experiment screen showing context and hypothesis, three build cards, validation bars for builds A and B, four signals and the Forge AI recommendation', caption: ['Signals, not vibes.', 'Each signal is tied to a build.'] },
        { kind: 'video', src: 'c8-decide.mp4', poster: 'c8-decide.jpg', title: 'Record the decision', alt: 'Choosing Proceed and recording the decision; the screen confirms Proceed with Build B, lists the evidence and next step, and says it has been saved to the Forge Library', caption: ['Four options, one record.', 'Why, evidence, risks, next step, saved to the Library.'] },
      ],
    },
  ],
  phone: { kind: 'image', src: 's6-mobile.jpg', phone: true, alt: 'Forge on a phone: the navigation collapses to an icon rail and the experiment’s cards stack full width', caption: ['Reads fine on a phone.', 'The nav folds to icons and the cards stack, so you can catch up between meetings.'] },
  numbers: [
    proto('3', 'builds against one hypothesis'),
    proto('10', 'test sessions behind the scores'),
    proto('6', 'things the AI challenges every time'),
    proto('1', 'decision, with its reasoning kept'),
  ],
  lessons: [],
  notYet: 'Forge is still my proposal to Sprinto, not a tool the team uses. It isn’t wired to NeoGrid components yet, and no real experiment has run through it end to end. The Access Review experiment runs on example data, and Build C hasn’t been tested.',
  sourceNote: 'Recorded from the working prototype. Figures are from the example experiment inside it.',
  colour: '#1B2557',
  cardShot: 'c1-experiment.jpg',
  cardProof: 'An idea becomes three clickable builds, an AI critique, tested evidence and one recorded decision, in an afternoon.',
}

export const orbit: CaseStudyData = {
  slug: 'orbit',
  to: '/work/orbit',
  kicker: 'AI product · My proposal to Sprinto, 2026',
  title: 'Sprinto Orbit: from a charter to a decision',
  lede: 'Everyone kept asking who buys and why. Orbit puts the answer, and the evidence behind it, one click away.',
  role: 'Idea, design and build',
  team: 'My own initiative, pitched to Sprinto',
  when: 'Nov 2026',
  stack: 'React 19 · NeoGrid · Claude',
  figures: [proto('268', 'signals, each with its source'), proto('61', 'GRC use cases mapped'), proto('5', 'customer mindsets')],
  hero: { kind: 'image', src: 's1-overview.jpg', title: 'Orbit · Overview', alt: 'Orbit’s Overview: four findings with big numbers (31% of signals, 49% of prospect signals, 1 persona in all five, 25 of 61 use cases), then five mindset tiles with their needs', caption: ['Findings first.', 'Overview leads with what the evidence says, and each card opens the proof.'] },
  tour: {
    src: 'orbit-tour.mp4',
    poster: 'poster.jpg',
    alt: 'One-minute tour of Sprinto Orbit: the Overview findings, a finding opening the map filtered, following a persona’s path to a use case’s evidence, a chart mark opening the map, search, and the Decision studio writing an example brief',
    beats: [
      ['Findings', 2.3],
      ['Map', 6.1],
      ['Evidence', 17.4],
      ['Charts', 24],
      ['Search', 32.8],
      ['Studio', 40.7],
      ['Brief', 49.1],
    ],
    note: 'The real app, recorded in the browser with nothing staged. Company names are fictional, and the brief is an example result.',
  },
  chapters: [
    {
      id: 'problem',
      nav: 'The problem',
      decision: 'Map what people need right now, not just who they are',
      body: [
        'A persona tells you who someone is. It doesn’t tell you what they need right now. The same GRC lead says “help me get through this quickly” on a Monday with an audit next week, and “help me turn compliance into an advantage” on a Friday planning next year.',
        'The evidence for either was scattered across calls, reports and Slack. Orbit pulls it into one map of 61 use cases.',
      ],
      figs: [fact('189', 'call recordings', 'Orbit research base'), fact('29', 'analyst documents', 'Orbit research base'), fact('115', 'sources in all', 'Orbit research base')],
    },
    {
      id: 'mindsets',
      nav: 'Five mindsets',
      decision: 'Tag every use case with the mindset behind it',
      body: ['We tagged all 61 GRC use cases with the mindset behind them. Now the question is “what state is the customer in?”, not just “who are they?”.'],
      figs: [
        fact('31%', 'Risk-Averse: help me avoid costly mistakes · 82 signals, 21 use cases', 'share of 268 signals'),
        fact('26%', 'Compliance-as-Growth: turn compliance into an advantage · 71 signals, 15 use cases', 'share of 268 signals'),
        fact('26%', 'Efficiency / Automation: do more with less effort · 70 signals, 15 use cases', 'share of 268 signals'),
        fact('11%', 'Compliance-is-a-Hurdle: get through this quickly · 29 signals, 7 use cases', 'share of 268 signals'),
        fact('6%', 'Verify-the-Machine: trust and control automation · 16 signals, 3 use cases', 'share of 268 signals'),
      ],
    },
    {
      id: 'evidence',
      nav: 'Follow the evidence',
      decision: 'Keep every claim one click from its source',
      body: ['Click a finding and the map opens, already filtered. Pick a persona to follow their path, then a use case to read the quotes behind it.'],
      clips: [
        { kind: 'video', src: 'c1-findings.mp4', poster: 'c1-findings.jpg', title: 'Overview → Map view', alt: 'Clicking the finding that 25 of 61 use cases carry two mindsets, which opens the map filtered to the Risk-Averse plus Verify pair', caption: ['A finding opens its map.', '“25 use cases carry two mindsets” lands on exactly that pair.'] },
        { kind: 'video', src: 'c2-path.mp4', poster: 'c2-path.jpg', title: 'Map · pick a persona', alt: 'On the map, clicking the CISO persona card highlights its path and opens the CISO panel', caption: ['Follow one path.', 'The CISO card lights its links and opens who they are.'] },
        { kind: 'video', src: 'c3-evidence.mp4', poster: 'c3-evidence.jpg', title: 'Map · read the evidence', alt: 'Clicking a use case in the CISO panel opens its evidence: the end-to-end flow and quotes tagged customer, prospect or analyst', caption: ['Quotes, tagged by voice.', 'Customer, prospect or analyst, so you know whose words you’re reading.'] },
      ],
    },
    {
      id: 'charts',
      nav: 'Ten ways to read it',
      decision: 'Make every chart a door into the map',
      body: ['Ten charts, each answering one question. Every bar, cell and dot is a link, and search finds any of the 61 use cases from anywhere.'],
      clips: [
        { kind: 'image', src: 's3-charts.jpg', title: 'Orbit · Charts', alt: 'The Charts page: a stacked bar showing Risk-Averse has the most evidence but only 22% from calls, with each bar split into calls and analyst material', caption: ['Volume and voice.', 'Risk-Averse has the most signals, but most of it is analyst material.'] },
        { kind: 'video', src: 'c4-chart.mp4', poster: 'c4-chart.jpg', title: 'Heatmap → map', alt: 'Clicking the GRC lead by Risk-Averse heatmap cell opens the map from the persona side with that path selected', caption: ['Any mark is a door.', 'One heatmap cell opens the map, already on that path.'] },
        { kind: 'video', src: 'c5-search.mp4', poster: 'c5-search.jpg', title: 'Search · press /', alt: 'Pressing slash, typing jira, and picking the first result opens that use case on the map with its evidence panel', caption: ['Search everything.', 'Type a tool like “jira” and jump straight to the use case.'] },
      ],
    },
    {
      id: 'decision',
      nav: 'Question to decision',
      decision: 'Write the brief only from the evidence pack',
      body: ['Pick your team and a question. Orbit packs the evidence, Claude writes the brief from that pack only, and you save, copy or download it. Eight teams get eight brief formats.'],
      clips: [
        { kind: 'video', src: 'c6-pack.mp4', poster: 'c6-pack.jpg', title: 'Pick a question', alt: 'In the Decision studio, picking the starter question about integrations or AI guardrails links Efficiency and Verify and rebuilds the evidence pack', caption: ['The pack builds itself.', 'Counts, sources and top use cases.'] },
        { kind: 'video', src: 'c7-brief.mp4', poster: 'c7-brief.jpg', title: 'Generate · example result', alt: 'Pressing Generate decision brief streams an example brief with Recommendation, Evidence, Gaps, Moment of consequence and Decision record headings', caption: ['Written live.', 'This brief is an example; in the app Claude writes it.'] },
        { kind: 'video', src: 'c8-save.mp4', poster: 'c8-save.jpg', title: 'Save result', alt: 'Opening the Save result menu shows Team library, My drafts, three copy formats and five download formats', caption: ['Keep it your way.', 'Team library, drafts, Word, PDF and more.'] },
      ],
    },
  ],
  phone: { kind: 'image', src: 's5-mobile.jpg', phone: true, alt: 'Orbit on a phone: the findings cards stacked full width under a compact top bar with a menu button', caption: ['Works on a phone, too.', 'The sidebar folds into a menu and the cards stack.'] },
  numbers: [
    proto('61', 'GRC use cases mapped'),
    proto('268', 'signals, each with its source'),
    proto('5', 'customer mindsets'),
    proto('25', 'use cases where two mindsets collide'),
  ],
  lessons: [],
  notYet: 'Orbit is still my proposal to Sprinto, not a tool the team uses. It has one data snapshot, so “rising” doesn’t mean anything yet. Sign-in and a second data refresh come next.',
  sourceNote: 'Recorded from a copy with fictional company names and generic analyst labels.',
  colour: '#4A3311',
  cardShot: 's1-overview.jpg',
  cardProof: '268 sourced customer signals on one map, and a cited brief written from them in one click.',
}

export const newStudies = [phoenix, neogrid, forge, orbit]
