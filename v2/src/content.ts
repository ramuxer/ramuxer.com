// Content for the 2026-11 redesign (home, work). Every number is copied from its case study, with the same label.
import type { Evidence } from './data'
import { newStudies } from './studies'

export type Stat = { num: string; what: string; label: Evidence }
export type Case = {
  to: string
  kicker: string
  title: string
  proof: string
  stats: Stat[]
  miss: string
  colour: string // card background; white text sits on it
  shot: string // what the screenshot slot should show
  img?: string // a real screenshot; replaces the slot when set
  wide?: boolean
}

export const cases: Case[] = [
  {
    to: '/work/three-streams-and-a-stack',
    kicker: 'Flagship · Sprinto 2024–26',
    title: 'Three streams and a stack',
    proof: 'A design team and a design system run as one argument: three streams with different definitions of good, a ladder that levels people by the question they own, and a stack where a lower layer may specialise a higher one but never silently contradict it.',
    stats: [
      { num: '83%', what: 'of everyday stories owned independently by designers', label: 'measured' },
      { num: '92%', what: 'design-system coverage against a 90% target', label: 'shipped' },
      { num: '8 / 3', what: 'designers, across three streams', label: 'shipped' },
    ],
    miss: 'The model runs, but its outcomes aren’t yet measured as a system.',
    colour: '#4A0F24',
    shot: 'The stack and the streams, or a NeoGrid screen',
    wide: true,
  },
  {
    to: '/work/sprintox',
    kicker: 'SprintoX · AI-native onboarding',
    title: 'Compliance as a state, not a checklist',
    proof: 'A system that sets itself up, keeps a living compliance state, and interrupts people only when its confidence drops.',
    stats: [
      { num: '5–6 hrs → 40 min', what: 'account-manager time per customer setup', label: 'shipped' },
      { num: '100%', what: 'of sub-25-employee onboardings run through it', label: 'shipped' },
    ],
    miss: 'Enterprise adoption hasn’t followed. Accuracy and trust gaps are the reason.',
    colour: '#0D3B3A',
    shot: 'SprintoX setup flow',
  },
  {
    to: '/work/ask-ai',
    kicker: 'Ask AI · AI UX patterns',
    title: 'Conversation as the control plane',
    proof: 'Not a chatbot bolted onto a dashboard: an action layer that knows which record you’re on.',
    stats: [
      { num: '15+', what: 'product pages running the same entity-aware drawer', label: 'shipped' },
      { num: '12+', what: 'AI UX patterns in the design system, with guardrails', label: 'shipped' },
    ],
    miss: 'Output quality is still being improved, round by measured round.',
    colour: '#1B2557',
    shot: 'Ask AI drawer on a record page',
  },
  {
    to: '/work/design-system',
    kicker: 'Constitution · NeoGrid · RedPill · Datum · Forge',
    title: 'A design system is a decision system',
    proof: 'Five layers from brand promise to executable code, with one rule between them.',
    stats: [
      { num: '25%', what: 'faster implementation with NeoGrid', label: 'measured' },
      { num: '7 → 3', what: 'tabs in the People area after the rebuild', label: 'shipped' },
    ],
    miss: 'The real test is an independent team reusing a pattern without us. That review runs in January 2027.',
    colour: '#2B2F36',
    shot: 'NeoGrid components or the People area',
  },
  {
    to: '/work/design-org',
    kicker: 'Three streams · Ownership ladder · Builder OS',
    title: 'A design org that works without me in the room',
    proof: 'Eight designers, three mandates, and a ladder from owning a solution to owning a business outcome.',
    stats: [
      { num: '6', what: 'pods, each with an owner and a measurable charter', label: 'shipped' },
      { num: '4–5', what: 'small fixes shipped by designers in a week via Builder OS', label: 'measured' },
    ],
    miss: 'Builder OS first read as activity, not outcome. Some felt the ladder made the job “basically a PM role.”',
    colour: '#4A3311',
    shot: 'Builder OS or the team’s planning board',
  },
]

export type Role = { years: string; company: string; role: string; summary: string; to?: string }
export const experience: Role[] = [
  { years: '2024 – now', company: 'Sprinto', role: 'Principal Product Designer · 8 designers', summary: 'AI-first compliance. Three streams: new products and AI, core product, and simplification. NeoGrid, Ask AI and SprintoX.', to: '/work/sprinto' },
  { years: '2023 – 24', company: 'Sprouts.ai', role: 'Head of Design, Product & Marketing', summary: 'First design system and brand from zero. Revamp 3.0, diagnostic to shipped in three months.', to: '/work/sprouts' },
  { years: '2022 – 23', company: 'Birdeye', role: 'Principal Product Designer', summary: 'Sole designer on Appointments, 0 to 1. Design tokens halved the handoff rate.', to: '/work/birdeye' },
  { years: '2020 – 21', company: 'Yubi (CredAvenue)', role: 'VP Design', summary: 'Built the design function from zero. Five app experiences into one component library.', to: '/work/yubi' },
  { years: '2015 – 20', company: 'Chargebee', role: 'Lead UI Designer', summary: 'Employee #43. Leap UI scaled design from 1 to 30+. Implementation from 6+ months to 8 weeks.', to: '/work/chargebee' },
  { years: '2014 – 15', company: 'Ellucian', role: 'Senior UX Designer', summary: 'One style guide across enterprise finance, and the first mobile experience.', to: '/work/early-career' },
  { years: '2003 – 14', company: 'Ad agencies, then the web', role: 'Graphic designer → interface designer', summary: 'BFA and MFA in visual communication. Ad agencies in Chennai, then Bridge Technologies and Imaginea.', to: '/path' },
]

// Logo files in v2/public/logos/. Sprinto, Sprouts.ai, Birdeye and Yubi are RK's files, converted to greyscale with
// transparent backgrounds; Chargebee and Ellucian come from their own websites' headers (2026-11-15).
// A company whose file is missing shows its name instead.
export const companies = [
  { name: 'Sprinto', file: 'sprinto.png' },
  { name: 'Sprouts.ai', file: 'sprouts.png' },
  { name: 'Birdeye', file: 'birdeye.png' },
  { name: 'Yubi', file: 'yubi.png' },
  { name: 'Chargebee', file: 'chargebee.svg' },
  { name: 'Ellucian', file: 'ellucian.svg' },
]

export const expertise = [
  { title: 'Design systems', text: 'Systems that hold decisions, not just components: NeoGrid at 92% coverage, tokens, and contracts AI agents can build with.' },
  { title: 'AI UX', text: 'Agentic actions people can trust: provenance, confidence and an escape path as required fields. Ask AI across 15+ pages.' },
  { title: 'Design orgs', text: 'Streams with different mandates, an ownership ladder, and rituals that tie design to business metrics.' },
  { title: 'Complex B2B', text: 'Compliance, billing, lending and payments: products where the software is hard and the trust matters.' },
]

// Sprinto at a glance: every number copied from its case study, with the same label.
export const sprintoMetrics: Stat[] = [
  { num: '5–6 hrs → 40 min', what: 'Setup time per customer with SprintoX', label: 'shipped' },
  { num: '42.3%', what: 'Visitor → signup after SprintoX launched', label: 'measured' },
  { num: '37.8%', what: 'Signup → activation after SprintoX launched', label: 'measured' },
  { num: '15+', what: 'Product pages running Ask AI', label: 'shipped' },
  { num: '12+', what: 'AI UX patterns in the design system, with guardrails', label: 'shipped' },
  { num: '92%', what: 'Design-system coverage against a 90% target', label: 'shipped' },
  { num: '25%', what: 'Faster implementation with NeoGrid', label: 'measured' },
  { num: '−20%', what: 'Engineering tickets for UI inconsistencies', label: 'measured' },
  { num: '500+', what: 'Design-system support threads resolved in a quarter', label: 'measured' },
  { num: '83%', what: 'Everyday stories owned independently by designers', label: 'measured' },
  { num: '7 → 3', what: 'Tabs in the People area after the rebuild', label: 'shipped' },
  { num: '3–4 → 1', what: 'Steps to create an audit', label: 'shipped' },
]

// Home "How I design systems and AI" (2026-12 refresh). Each under 40 words.
export const principles = [
  { title: 'Let the AI draft. Make a person decide.', text: 'The AI shows what it read, drafts an answer, then stops. Nothing lands on the record until a person answers each decision and says why.' },
  { title: 'Unknown is a state.', text: '“Couldn’t check” never counts as passing or failing. Honest numbers can look worse than one tidy percentage, and that’s how people learn to trust them.' },
  { title: 'Put the rule in code, not in a guideline.', text: 'The fixes that lasted were built into the components. Rules that lived only in a document got forgotten the first time someone was in a hurry.' },
  { title: 'Every number carries its source.', text: 'Before significant work starts, we agree what metric moves, what the baseline is and how we’ll measure it. Every figure on this site is labelled by how it was verified.' },
]

// The four 2026-12 case studies, shown first on Home and Work.
export const recentCases: Case[] = newStudies.map((st, i) => ({
  to: st.to,
  kicker: st.kicker,
  title: st.title.split(':')[0],
  proof: st.cardProof ?? '',
  stats: st.figures.slice(0, 2).map((f) => ({ num: f.num, what: f.what, label: f.label })),
  miss: String(st.notYet),
  colour: st.colour,
  shot: st.hero.alt,
  img: st.cardShot ? `/cases/${st.slug}/${st.cardShot}` : undefined,
  wide: i === 0 || i === 3,
}))
