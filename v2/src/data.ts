
export type Evidence = 'shipped' | 'measured' | 'progress' | 'target' | 'research' | 'prototype'
export const evidenceText: Record<Evidence, [string, string]> = {
  shipped: ['Shipped', 'live in the product'],
  measured: ['Measured', 'tracked against a baseline'],
  progress: ['In progress', 'being built'],
  target: ['Target', 'a goal, not a result yet'],
  research: ['Research', 'from analytics, customer calls or research studies'],
  prototype: ['Prototype', 'measured in the working prototype, not production'],
}

export type Receipt = { num: string; what: string; small?: string; label: Evidence }

export const homeReceipts: Receipt[] = [
  { num: '5–6 hrs → 40 min', what: 'Setup time per customer, SprintoX.', small: 'Every sub-25-employee onboarding now runs through it instead of a technical account manager.', label: 'shipped' },
  { num: '92%', what: 'Design-system coverage against a 90% target.', small: 'NeoGrid across the product, with 51+ components and a shared token architecture.', label: 'shipped' },
  { num: '25%', what: 'Faster implementation at Sprinto with NeoGrid.', small: 'Engineers build from shared components and tokens instead of one-off screens.', label: 'measured' },
  { num: '15+', what: 'Product pages running Ask AI.', small: 'An entity-aware action layer, reused across the product instead of rebuilt page by page.', label: 'shipped' },
  { num: '12+', what: 'AI UX patterns with guardrails.', small: 'Provenance, confidence and an escape path are required fields, not nice-to-haves.', label: 'shipped' },
  { num: '3–4 → 1', what: 'Steps to create an audit.', small: 'Part of the simplification stream: small, visible fixes customers notice.', label: 'shipped' },
]

export type Study = { to: string; external?: boolean; kicker: string; title: string; proof: string; miss: string }

export const flagship: Study = {
  to: '/work/three-streams-and-a-stack',
  kicker: 'Flagship case study, Sprinto 2024–26',
  title: 'Three streams and a stack',
  proof: 'How I run a design team and a design system as one argument. Three streams with different definitions of good, a ladder that levels people by the question they own, and a four-layer stack where a lower layer may specialise a higher one but never silently contradict it.',
  miss: 'The model runs, but its outcomes aren’t yet measured as a system.',
}

export const studies: Study[] = [
  { to: '/work/sprintox', kicker: 'SprintoX, AI-native onboarding', title: 'Turning compliance from a checklist into a state', proof: 'Customers needed a person to walk them to audit readiness. We designed a system that sets itself up, keeps a living compliance state, and only interrupts people when its confidence drops. Setup went from 5–6 hours to 40 minutes.', miss: 'Enterprise adoption hasn’t followed. Accuracy and trust gaps are the reason, and they’re named in the story.' },
  { to: '/work/ask-ai', kicker: 'Ask AI, AI UX patterns', title: 'Conversation as the control plane', proof: 'Most B2B AI is a chatbot bolted onto a dashboard. Ask AI is an action layer that knows which record you’re on. It runs on 15+ pages and sits on 12+ patterns with built-in guardrails.', miss: 'Output quality is still being improved. The story shows how we measure it and what changes each round.' },
  { to: '/work/design-system', kicker: 'Constitution, NeoGrid, RedPill, Datum, Forge', title: 'A design system is an organizational decision system', proof: 'Five layers, from brand promise to executable code, with one rule between them. 92% coverage, 51+ components, 25% faster implementation, and the People area cut from seven tabs to three.', miss: 'The real test is an independent team reusing a pattern without us. That review runs in January 2027.' },
  { to: '/work/design-org', kicker: 'Three streams, ownership ladder, Builder OS', title: 'Designing a design org that works without me in the room', proof: 'Eight designers, three streams with different mandates, and a ladder from owning a solution to owning a business outcome. Builder OS, which I co-created and orchestrated, let designers ship small fixes with AI coding tools.', miss: 'Builder OS first read as activity, not outcome. Some designers felt the ladder made the job “basically a PM role.” Both changed how I frame the work.' },
]

export const lifecycle = ['Signal', 'Analysis', 'Recommendation', 'Action', 'Approval', 'Execution', 'Verification', 'Evidence', 'Recovery']
export const hotStages = new Set(['Approval', 'Verification', 'Evidence', 'Recovery'])
