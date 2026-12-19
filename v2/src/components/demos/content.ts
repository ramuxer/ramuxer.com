// Copy for the interactive demos. Every line is taken from the Phoenix and design-system case studies; no new numbers.

export const aiStates = [
  { id: 'ask', name: 'You ask', line: '“Decide both pending exceptions.” The request names the work, not the steps.' },
  { id: 'reading', name: 'Reading', line: 'It says what it read: control records, 2 matched.' },
  { id: 'drafting', name: 'Drafting', line: 'It drafts a decision for each exception, with its reason. Nothing is written to the record yet.' },
  { id: 'decide', name: 'Needs your decision', line: 'The run pauses until a person answers each decision.' },
  { id: 'unknown', name: 'Couldn’t check', line: 'If a source can’t be read, it says so. “Couldn’t check” never counts as passing or failing.' },
  { id: 'done', name: 'On the record', line: 'Approve one, reject one, say why, and both land on the record.' },
] as const
export type AiStateId = (typeof aiStates)[number]['id']

export const phoenixBefore = ['Monitoring', 'Workflow checks', 'Tasks', 'Findings', 'Vendors', 'People', 'Policies', 'Risks', 'Assets', 'Audits']
export const phoenixAfter = ['What needs me', 'What do we have', 'What proves it', 'What are we deciding']

// Phoenix "Three rules you can press" (case-studies-kit/phoenix/page-text.md). Sample data; names are fictional.
export const widgetStates = ['Ready', 'Loading', 'Couldn’t load', 'Empty', 'All done'] as const
export type WidgetState = (typeof widgetStates)[number]
export const pendingGovern = [
  { what: '2 failing controls', who: 'Dev Rao and Lena Ortiz', lands: 'the controls list, filtered to the 2 failing' },
  { what: '2 exceptions to decide', who: 'Bruce Wayne · next due 31 Dec', lands: 'exactly those 2 exceptions' },
  { what: '1 policy version in review', who: 'Olivia Rhye', lands: 'that policy version' },
  { what: '2 high risks open', who: 'Olivia Rhye and Jae Kim', lands: 'the risks list, filtered to high severity' },
]
export const pendingAutomate = [
  { what: '3 runs blocked', who: 'Bruce Wayne, Priya Sharma and 1 more', lands: 'the 3 blocked runs' },
  { what: '2 runs waiting on a person', who: 'Olivia Rhye and Bruce Wayne', lands: 'the 2 runs waiting on a person' },
  { what: '2 campaigns due in 30 days', who: 'Bruce Wayne · next due 13 Oct', lands: 'the 2 campaigns due' },
]
export const citedFigures = [
  { text: '110 days', source: 'Audit date on the SOC 2 audit record' },
  { text: '2 controls are failing', source: 'Control records, 2 matched' },
  { text: '1 control couldn’t be checked', source: 'Kandji MDM last reported 3 days ago' },
]
export const reassignRows = [
  { system: 'Okta admin', person: 'Aiko Tan', state: 'pending' },
  { system: 'AWS production', person: 'Sam Ortiz', state: 'pending' },
  { system: 'GitHub owner', person: 'Ravi Nair', state: 'pending' },
  { system: 'Snowflake', person: 'Mei Chen', state: 'Approved' },
  { system: 'Salesforce', person: 'Tom Hale', state: 'Revoked' },
] as const

// Forge's loop (case-studies-kit/forge/page-text.md).
export const forgeLoop = [
  { id: 'context', name: 'Context', q: 'What do we know?' },
  { id: 'hypothesis', name: 'Hypothesis', q: 'What do we believe?' },
  { id: 'build', name: 'Build', q: 'What could it look like?' },
  { id: 'simulate', name: 'Simulate', q: 'Under real conditions' },
  { id: 'validate', name: 'Validate', q: 'What do people do?' },
  { id: 'decide', name: 'Decide', q: 'Proceed, iterate, reject, park' },
] as const
export type ForgeStep = (typeof forgeLoop)[number]['id']
