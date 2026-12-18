import { Table } from '../components/ui'

export function StreamsTable() {
  return (
    <Table
      head={['Stream', 'Mandate', 'The bar', 'The non-negotiable']}
      rows={[
        ['Core product', 'Customer-facing workflows, adoption, friction', 'L2, moving to L3', 'Every designer leads at least one customer conversation a month. Leads, not observes.'],
        ['New products and AI', 'SprintoX, AI-first products, AI governance, future bets', 'L3 and L4 for seniors', 'Seniors multiply others. Thinking that doesn’t transfer is the growth gap.'],
        ['Simplification', 'Navigation, information architecture, UX debt', 'Ship visibly, ship fast', 'Owned directly by me. Fewer committees, bounded scope.'],
      ]}
    />
  )
}

export function LadderTable() {
  return (
    <Table
      head={['Level', 'What you own', 'In practice']}
      rows={[
        ['L1', 'The solution', 'Given a problem, design the right solution'],
        ['L2', 'The workflow', 'Define how the whole workflow works, across screens and states'],
        ['L3', 'The problem', 'Find the right problem instead of solving what was handed over'],
        ['L4', 'The business outcome', 'Connect the work to adoption, retention or activation, and defend the choice'],
      ]}
    />
  )
}
