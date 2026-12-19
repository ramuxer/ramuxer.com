import { Link } from 'react-router-dom'
import { PageHead, Section, Table } from '../components/ui'
import { CaseGrid } from '../components/redesign'
import { cases, recentCases } from '../content'
import { useTitle } from '../components/useTitle'

const earlier: [string, string, string, string, string][] = [
  ['2023–24', 'Sprouts.ai', 'sprouts', 'Head of Design, Product & Marketing', 'First design system and brand from zero. Revamp 3.0, diagnostic to shipped in three months.'],
  ['2022–23', 'Birdeye', 'birdeye', 'Principal Product Designer', 'Sole designer on Appointments, 0 to 1. Design tokens halved the handoff rate.'],
  ['2020–21', 'Yubi (CredAvenue)', 'yubi', 'VP Design', 'Built the design function from zero. Five app experiences into one component library.'],
  ['2015–20', 'Chargebee', 'chargebee', 'Lead UI Designer', 'Employee #43. Leap UI scaled design from 1 to 30+. Implementation from 6+ months to 8 weeks.'],
  ['2014–15', 'Ellucian', 'early-career', 'Senior UX Designer', 'One style guide across enterprise finance, and the first mobile experience.'],
  ['2008–14', 'Early career', 'early-career', 'Ad agencies, then web', 'Graphic design to interface design. Fine Arts foundation.'],
]

export default function Work() {
  useTitle('Work · RK')
  return (
    <>
      <title>Work · RK</title>
      <PageHead
        crumb={['Home', '/']}
        eyebrow="Work · 2008–2026"
        title="The work, named for what it proves."
        lede="Four recent case studies from Sprinto, told as the decisions behind them. Then the flagship story, four more from Sprinto, and shorter chapters from the companies before it."
      />
      <Section
        id="recent"
        title="Recent, 2026"
        intro={<p>Working prototypes recorded in the browser: an AI-first Home, the design system under it, a studio for testing ideas, and a research map that writes decision briefs.</p>}
      >
        <CaseGrid items={recentCases} />
      </Section>
      <Section
        id="flag"
        title="Sprinto, 2024–now"
        intro={<p>An AI-first compliance platform. I lead product design end to end: the design system, the core workflows, the AI surfaces, and the team that builds them. <Link className="text-link" to="/work/sprinto">Everything from Sprinto</Link></p>}
      >
        <CaseGrid items={cases} />
      </Section>
      <Section
        id="earlier"
        title="Earlier work"
        intro={<p>A pattern I only saw in hindsight: I keep choosing software where the stakes are financial or legal, and the first thing I build is usually a design system.</p>}
      >
        <Table
          head={['Company', 'Years', 'Role', 'The short version']}
          rows={earlier.map(([yrs, co, id, role, short]) => [<Link key={id + co} to={`/work/${id}`}>{co}</Link>, <span key="y" className="yrs">{yrs}</span>, role, short])}
        />
      </Section>
    </>
  )
}
