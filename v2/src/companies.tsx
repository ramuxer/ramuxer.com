// Company pages for the roles before Sprinto (2026-12). Rewritten from RK's portfolio Figma file ("Portfolio V1"
// and "Keyinfo") and the earlier.html chapters. Every number keeps the evidence label it had on the old Earlier page.
import type { ReactNode } from 'react'
import type { Stat } from './content'

export type Project = {
  id: string
  title: string
  body: string[]
  points?: string[]
  viz?: ReactNode
  shot?: string // what the Figma frame shows; a placeholder until the image is exported
  img?: string
}

export type Company = {
  slug: string
  name: string
  when: string
  role: string
  domain: string
  headline: string
  lede: string
  stats: Stat[]
  owned: string[]
  shipped: string[]
  projects: Project[]
  lesson: string
  quote?: { text: string; name: string; role: string }
  colour: string
}

/* ---------- Small visualisations, built from the Figma content ---------- */

function Funnel() {
  const stages = [
    { k: 'BOFU', t: 'Bottom of funnel', d: 'Bottom of funnel: visitors most likely to convert.' },
    { k: 'MOFU', t: 'Middle of funnel', d: 'Middle of funnel: visitors who are interested and evaluating.' },
    { k: 'TOFU', t: 'Top of funnel', d: 'Top of funnel: visitors who are just discovering.' },
    { k: 'Not listed', t: 'Not listed', d: 'Pages left out of the classification.' },
  ]
  return (
    <ol className="viz-funnel" aria-label="Webpages classified by funnel stage">
      {stages.map((s, i) => (
        <li key={s.k} style={{ ['--w' as string]: `${100 - i * 16}%` }}>
          <b>{s.k}</b>
          <span>{s.d}</span>
        </li>
      ))}
    </ol>
  )
}

function Steps({ items, label }: { items: [string, string][]; label: string }) {
  return (
    <ol className="viz-steps" aria-label={label}>
      {items.map(([t, d], i) => (
        <li key={t}>
          <span className="viz-n">{i + 1}</span>
          <b>{t}</b>
          <span>{d}</span>
        </li>
      ))}
    </ol>
  )
}

function Pillars({ items, label }: { items: [string, string[]][]; label: string }) {
  return (
    <div className="viz-pillars" role="list" aria-label={label}>
      {items.map(([t, list]) => (
        <div key={t} role="listitem">
          <b>{t}</b>
          <ul>
            {list.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

function Compare({ before, after, label }: { before: [string, string]; after: [string, string]; label: string }) {
  return (
    <div className="viz-compare" role="group" aria-label={label}>
      <div>
        <span className="viz-tag">Before</span>
        <b>{before[0]}</b>
        <p>{before[1]}</p>
      </div>
      <span className="viz-arrow" aria-hidden="true">→</span>
      <div className="after">
        <span className="viz-tag">After</span>
        <b>{after[0]}</b>
        <p>{after[1]}</p>
      </div>
    </div>
  )
}

function Timeline({ rows, label }: { rows: [string, string, string][]; label: string }) {
  return (
    <ol className="viz-timeline" aria-label={label}>
      {rows.map(([when, what, d]) => (
        <li key={when + what}>
          <span className="viz-when">{when}</span>
          <b>{what}</b>
          <span>{d}</span>
        </li>
      ))}
    </ol>
  )
}

/* ---------- The companies ---------- */

export const companies: Company[] = [
  {
    slug: 'sprouts',
    name: 'Sprouts.ai',
    when: 'Jul 2023 – Jul 2024',
    role: 'Head of Design, Product & Marketing',
    domain: 'AI-native demand generation for B2B go-to-market teams',
    headline: 'Everything from zero, in one year',
    lede: 'I joined as one of the founding team and designed the product and the brand from scratch: the first design system, the first brand guidelines, a three-month revamp and the concept for what came next.',
    stats: [
      { num: '3 months', what: 'Revamp 3.0, from diagnosis to shipped product', label: 'shipped' },
      { num: '2 → 1', what: 'Visual languages: product and marketing unified for the first time', label: 'shipped' },
    ],
    owned: ['Product experience strategy across the platform', 'The design system, from nothing', 'Brand and marketing design, with the Head of Marketing', 'Investor-facing product concepts, in every investor meeting'],
    shipped: ["Sprouts' first design system and brand guidelines", 'Revamp 3.0, presented to users and investors', 'Product 4.0: the concept for the next experience and system', 'A right side pane, webpage scoring by funnel stage, and new dashboards', 'A new website to match the product'],
    projects: [
      {
        id: 'concept',
        title: 'Start with a concept people can react to',
        body: [
          'The product had grown faster than its visual language, and there were almost no shared components. Before changing anything, I built an app concept to collect feedback from customers, stakeholders and internal users on a regular rhythm.',
          'The concept did two jobs. It showed people where the product was heading, and it gave me a reason to build a design system in parallel, so the new screens were made from real components rather than one-offs.',
        ],
        shot: 'The app revamp concept',
        img: '/companies/sprouts/concept.webp',
      },
      {
        id: 'revamp',
        title: 'Revamp 3.0: fix what customers feel first',
        body: ['A full redesign would have taken too long, so the first move was a set of fixes to the product people were already using. An audit of the existing experience, done with the cross-functional team, set the list.'],
        points: [
          'Typos, icons and visual balance corrected across the app',
          'Every modal box upgraded',
          'Filters made clearer, with more context when the menu collapses',
          'Quick actions added to the sticky column',
          'Module switching moved to the top of the page',
          'A new right side pane for more detail, which most customers welcomed',
          'Popovers to see a profile without leaving the page',
          'A refreshed look for multi-query search, website visitors, settings and integrations',
        ],
        viz: <Steps label="Revamp 3.0, step by step" items={[['Audit', 'Review the existing experience with the cross-functional team.'], ['Prioritise', 'Pick the fixes customers notice first.'], ['Ship', 'Revamp the UI and UX in three months.'], ['Show', 'Demo it to users and investors with confidence.']]} />,
        shot: 'Revamp 3.0, before and after',
        img: '/companies/sprouts/revamp.webp',
      },
      {
        id: 'side-pane',
        title: 'A side pane, then a pattern',
        body: [
          'The right side pane was the first interface to get the new look. There had been no place to show more detail without leaving the page; now there was.',
          'After release, the question became where else the same component belonged, so more of the product could add context the same way.',
        ],
        shot: 'The right side pane',
        img: '/companies/sprouts/sidepane.webp',
      },
      {
        id: 'webpages',
        title: 'Webpages, scored by funnel stage',
        body: ['A feature new to the product category: it reads a customer’s website pages and sorts them by visitor interest and how likely they are to convert, so marketing can plan for each stage of the funnel.'],
        viz: <Funnel />,
        shot: 'The Webpages feature',
        img: '/companies/sprouts/webpages.webp',
      },
      {
        id: 'dashboards',
        title: 'Dashboards for visitors and campaigns',
        body: ['A dashboard that puts website-visitor and campaign data in one place, with real-time monitoring and detailed analytics, so teams decide from what is happening now.'],
        shot: 'The new dashboards',
        img: '/companies/sprouts/dashboards.webp',
      },
      {
        id: 'website',
        title: 'A website that matches the product',
        body: ['After the app work, the website looked like a different company. I designed a new concept, gathered feedback, then made it live, so the brand people met first matched the product they used.'],
        shot: 'The website revamp',
        img: '/companies/sprouts/website.webp',
      },
    ],
    lesson: 'A recommendation a salesperson doesn’t trust is worse than no recommendation. They’ll work around it, and now you’ve added a step.',
    quote: { text: 'An exceptional design leader who brings together strong creative vision, user empathy, and a deep understanding of how design drives business outcomes.', name: 'Goutham Joshi', role: 'Managed RK at Sprouts.ai' },
    colour: '#0D3B3A',
  },
  {
    slug: 'birdeye',
    name: 'Birdeye',
    when: 'Mar 2022 – Jul 2023',
    role: 'Principal Product Designer',
    domain: 'A customer experience platform for reviews, reputation and customer interactions',
    headline: 'Sole designer on a 0-to-1 product',
    lede: 'After a six-month career break, I joined Birdeye to own Appointments end to end, as the only designer on it, and to lead design for Payments, where money changes hands and the tolerance for ambiguity is zero.',
    stats: [
      { num: '−50%', what: 'Design handoff rate after design tokens', label: 'measured' },
      { num: '10%', what: 'User adoption driven by the checkout redesign', label: 'measured' },
      { num: '$100M+', what: 'Birdeye growth that the Appointments and Payments work helped drive', label: 'measured' },
    ],
    owned: ['Product experience across Appointments and Payments', 'Customer engagement workflows', 'Analytics and insights UX', 'Contributions to the design systems team'],
    shipped: ['Appointments, owned 0 to 1 as the only designer', 'A custom checkout for the Payments product', 'Design tokens across the system', 'AI features across Appointments and Payments'],
    projects: [
      {
        id: 'appointments',
        title: 'Appointments, from scope to launch',
        body: [
          'Appointments was a new product the company was waiting for. I started by learning the scope and what stakeholders expected, then explored solutions against those expectations.',
          'As the only designer, I took it from concept to launch in about three months: designing, testing with users and stakeholders, and staying with engineering through implementation.',
        ],
        viz: <Steps label="How Appointments was built" items={[['Scope', 'Learn what the product must do and what stakeholders expect.'], ['Explore', 'Concept several solutions against those expectations.'], ['Test', 'Take feedback from users and stakeholders on each round.'], ['Launch', 'Ship it, then stay with engineering through the details.']]} />,
        shot: 'Appointments scheduling screens',
        img: '/companies/birdeye/appointments.webp',
      },
      {
        id: 'payments',
        title: 'Payments, and a custom checkout',
        body: [
          'Payments and subscriptions were already my specialty from Chargebee, so I could get useful quickly. I took design ownership of the payments team: improving existing features and shaping new ones.',
          'The custom checkout let Birdeye customers take payments with in-house options as well as the ones already offered, such as cards and PayPal. The work meant thinking through every touchpoint with the other products, and designing, testing and debugging alongside the team.',
        ],
        shot: 'Payments and the custom checkout',
        img: '/companies/birdeye/payments.webp',
      },
      {
        id: 'tokens',
        title: 'Design tokens in the design systems team',
        body: ['Alongside product work, I helped establish and govern one design language across Birdeye’s products: reusable components, patterns, and design tokens.'],
        viz: <Compare label="Handoff before and after design tokens" before={['Pixel values', 'Handoff conversations were about exact sizes and colours.']} after={['Intent', 'Tokens carried the values, so the conversation moved to what the design meant.']} />,
      },
      {
        id: 'birdai',
        title: 'BirdAI and a revamp concept',
        body: ['I also worked on AI features in Appointments and Payments, and on a concept for revamping the wider product experience.'],
        shot: 'BirdAI writing assist: regenerate, shorten, lengthen, fix grammar',
        img: '/companies/birdeye/birdai.webp',
      },
    ],
    lesson: 'Design tokens halved the handoff rate. Not because the designs got better, but because the conversation stopped being about pixel values and started being about intent.',
    colour: '#1B2557',
  },
  {
    slug: 'yubi',
    name: 'Yubi (CredAvenue)',
    when: 'May 2020 – Nov 2021',
    role: 'VP Design',
    domain: 'A fintech marketplace connecting enterprises, lenders and investors for debt financing',
    headline: 'Building a design team, then a company language',
    lede: 'I left Chargebee to build a design team from zero. At Yubi I restructured and led product designers, researchers, design systems, UX writers and marketing designers, and gave five app experiences one component library.',
    stats: [
      { num: '3 mo → 4 wk', what: 'Implementation time after the design system', label: 'measured' },
      { num: '5 → 1', what: 'App experiences consolidated into one component library', label: 'shipped' },
      { num: '100%', what: 'On-time delivery through stakeholder-led prioritisation', label: 'measured' },
      { num: '15', what: 'People coached across UX, UI, writing, systems and research', label: 'shipped' },
    ],
    owned: ['Design leadership for the whole marketplace', 'The UX vision, strategy and design direction', 'Brand and visual identity', 'The design system and its guidelines'],
    shipped: ['The design function, from scratch', 'Three new disciplines: interface design, user research and UX writing', 'The CredAvenue Design System, one component library for five apps', 'Self-serve onboarding for borrowers and investors', 'A new brand, logo and website'],
    projects: [
      {
        id: 'diagnosis',
        title: 'Name what is going wrong before fixing it',
        body: [
          'I arrived ready for the work, but the team had real problems: little collaboration, poor time management, uneven quality, a thin understanding of the business and no shared workflow. All of it showed in the design.',
          'So the first plan was about people and structure, not screens: fill the team with the right people, build alliances with the other functions, and give everyone a common language so fewer things needed a second meeting.',
        ],
        viz: <Steps label="The team plan" items={[['Fill the gaps', 'Decide which kinds of teammates the work actually needs.'], ['Lay the foundation', 'Choose the structure that solves today’s problems.'], ['Structure the team', 'Don’t design for every future problem; fix the current ones.'], ['Keep learning', 'Adjust the team as the company changes.']]} />,
      },
      {
        id: 'structure',
        title: 'Hire for disciplines, not just headcount',
        body: [
          'The structure named the disciplines the product needed. Interface designers to raise visual quality and handle enterprise UX. People who could write flows and work with engineers. A researcher to fit user research into the process. And UX writing, because without good copy there is no good experience.',
        ],
        viz: <Pillars label="The disciplines in the team" items={[['Interface design', ['Visual quality', 'Enterprise UX', 'Flows and interaction']], ['User research', ['Methods per situation', 'Part of the process, not an extra']], ['UX writing', ['Copy on every project', 'A shared voice']], ['Design systems', ['Components and guidelines', 'Principles per component']], ['Marketing design', ['Brand', 'Website and social']]]} />,
      },
      {
        id: 'leading',
        title: 'What leading the team actually involved',
        body: ['I saw the job as helping the team grow with the company: delegate, listen, resolve conflict, and make collaboration between roles easy. In practice the work fell into four parts.'],
        viz: <Pillars label="The four parts of the job" items={[['Hiring', ['Screening candidates', 'Phone and in-person interviews', 'Meeting potential candidates']], ['Team management', ['Weekly 1:1s', 'Performance reviews', 'Conflict resolution']], ['Design direction', ['Critique of every designer’s work', 'A vision for the future', 'The design system']], ['Team operations', ['Work prioritisation', 'Stand-ups, team critique and other rituals', 'Messy design projects']]]} />,
      },
      {
        id: 'allies',
        title: 'Treat the org chart as allies',
        body: ['An org chart is a group of possible allies, so the team got to know them: design review days on the calendar with specific people invited, work posted where anyone could see and question it, and feedback asked for at every step. We also documented decisions as we made them, and taught the company about design through events and office hours.'],
      },
      {
        id: 'system',
        title: 'One design system for five apps',
        body: [
          'I worked daily with the interface design team to get the component library built and used by engineers and designers. We started with the basic components and the style library, and the product looked consistent for the first time.',
          'Each component shipped with guidelines and principles, not just a symbol. Front-end engineers saw how much time it saved them, and started caring more about UI quality too.',
        ],
        viz: <Compare label="Implementation time" before={['3 months', 'Implementation time before the design system.']} after={['4 weeks', 'Implementation time after it. Measured.']} />,
        shot: 'The CredAvenue design system',
        img: '/companies/yubi/system.webp',
      },
      {
        id: 'results',
        title: 'Results: onboarding first, then the brand',
        body: [
          'The first months were spent with leadership and the team, turning product requirements into a design vision. As people started to trust me with their thoughts on people, culture and process, collaboration and productivity improved.',
          'The first product target was customer onboarding, a long form full of questions. Quick iterations moved it toward self-serve onboarding for borrowers and investors. Then came a brand and layout refresh, and a design system for both the app and marketing.',
        ],
        shot: 'Onboarding, the app and the website',
        img: '/companies/yubi/results.webp',
      },
    ],
    lesson: 'Standing up user research and UX writing as named disciplines, not things a product designer does on the side, is the decision I’d repeat everywhere. It changes what the company thinks design is for.',
    colour: '#4A3311',
  },
  {
    slug: 'chargebee',
    name: 'Chargebee',
    when: 'Apr 2015 – May 2020',
    role: 'Lead UI Designer',
    domain: 'Subscription billing for SaaS companies worldwide',
    headline: 'Five years, four different jobs',
    lede: 'I joined as employee #43, when Chargebee was a startup of about fifty people. By the time I left in 2020 it had 600+ people in three locations and a design team of 30+, still working from the foundations I set up in 2015.',
    stats: [
      { num: '6+ mo → 8 wk', what: 'Implementation time after the design system', label: 'measured' },
      { num: '~20%', what: 'Increase in product adoption from optimising core action flows', label: 'measured' },
      { num: '−50%', what: 'Integration delivery time: a new app in about two sprints instead of four', label: 'measured' },
      { num: '−5%', what: 'Feature-specific support tickets, through UI changes and contextual help', label: 'measured' },
    ],
    owned: ['Interface design across the billing platform', 'Subscription management workflows', 'The design system', 'Mentoring as the design team grew'],
    shipped: ['Leap UI, the design language that scaled the team from 1 to 30+ designers', 'A modal system that replaced full-page reloads', 'An eight-month rebrand, including a new logotype', 'TimeMachine and the email notifications revamp', 'An integration framework that made a new app a two-sprint job'],
    projects: [
      {
        id: 'roles',
        title: 'Four jobs in one company',
        body: ['In the early days I designed everything: websites, sales and marketing collateral, social and blog illustrations, branding and design ops. As the company grew, the job changed under me.'],
        viz: <Timeline label="RK's roles at Chargebee" rows={[['First', 'Founding designer', 'Websites, marketing, illustration, branding and the first product screens.'], ['Then', 'Rebrand', 'More than eight months on a new logo and brand guidelines.'], ['Then', 'Lead, Interface & Design Systems', 'Reporting to the Senior Director of Design; most new features and the visual overhaul.'], ['Last', 'Leap UI', 'The design language system the whole team builds with.']]} />,
      },
      {
        id: 'interface',
        title: 'Leading interface and design systems',
        body: [
          'I led the interface design team and helped set product direction, so product designers had established guidelines to follow. I designed most of the new features and overhauled the visual design for product and marketing.',
          'The design system was backed by a web UI kit and guidelines, and the workflow around it mattered as much: a shared design repository, and system solution docs written by every product designer for their features.',
        ],
        points: ['Solutions defined with engineers and product managers', 'High-level, detailed and interactive prototypes', 'Iteration from research, customer feedback and team reviews', 'Project progress documented, and the design system promoted inside the company'],
      },
      {
        id: 'brand',
        title: 'An eight-month rebrand',
        body: [
          'Two of us shared product and marketing work, but the focus was the logo. Over more than eight months I explored options, took feedback from my manager and stakeholders, and wrote design guidelines from the brand direction.',
          'We put every idea on a wall with sticky notes so anyone could vote and comment. People started asking about the next iteration, and the founders’ support let us move faster. Paul von Excite helped us shape the logotype, translating stakeholders’ thinking into letterforms.',
        ],
        shot: 'The Chargebee rebrand and logotype',
        img: '/companies/chargebee/brand.webp',
      },
      {
        id: 'leap',
        title: 'Leap UI: what years of iteration add up to',
        body: ['Leap UI came after years of understanding the product and iterating on its interfaces, and many customer feedback sessions. By then we knew what to build, and the system encoded it.'],
        viz: <Compare label="Implementation time" before={['6+ months', 'Implementation time before the design system.']} after={['8 weeks', 'Implementation time after it. Measured.']} />,
        shot: 'Leap UI',
        img: '/companies/chargebee/leap.webp',
      },
      {
        id: 'modals',
        title: 'A modal system instead of full-page reloads',
        body: [
          'We could not revamp the whole interface while product priorities moved, so we started with actions, each of which was a full page load that frustrated users. Every action moved into a modal box system.',
          'We tested each change against FullStory session recordings and iterated quickly. The results gave product managers the confidence to prioritise actions first, and gave engineering a clearer roadmap.',
        ],
        viz: <Compare label="Actions before and after the modal system" before={['Full page load', 'Every action left the page and lost your place.']} after={['Modal box', 'Actions happen in place, tested against session recordings.']} />,
        shot: 'The modal box system',
        img: '/companies/chargebee/modals.webp',
      },
      {
        id: 'email',
        title: 'Email notifications to industry standard',
        body: ['After the action revamp, more people used the actions module. Next were email notifications, which most customers used to alert their own customers about subscription activity. We rebuilt the email module to industry standards, added template customisation, quick actions and scheduling, and rewrote the content of every notification.'],
        shot: 'Email notifications',
        img: '/companies/chargebee/email.webp',
      },
      {
        id: 'more',
        title: 'TimeMachine and more',
        body: ['TimeMachine lets a merchant test and see scheduled subscription behaviour instantly. Other projects included a modern invoice template and a UI system for the integration framework, which made adding a new app a two-sprint job instead of four.'],
        shot: 'Subscription TimeMachine',
        img: '/companies/chargebee/timemachine.webp',
      },
    ],
    lesson: 'The modal system looked like a component decision. It was really a decision about whether users should ever lose their place. Once we’d made it, a whole category of complaints stopped arriving.',
    quote: { text: 'The most skilled yet most humble designer I have known since 2017.', name: 'Prashant Kothari Jain', role: 'First PM hire at Chargebee' },
    colour: '#4A0F24',
  },
  {
    slug: 'early-career',
    name: 'Ellucian and the early years',
    when: '2008 – 2015',
    role: 'Graphic designer → Senior UX Designer',
    domain: 'Print, web services and enterprise software for universities',
    headline: 'The years before the job titles',
    lede: 'Self-taught in software, from a Fine Arts foundation. Agency and print work taught me to defend a decision to someone paying for it. Web services taught me that a design which can’t be built isn’t a design. Ellucian taught me what a style guide is really for.',
    stats: [],
    owned: ['Enterprise UX for Ellucian’s finance module', 'Mobile UX architecture', 'Brand, print and web work', 'Front-end builds and HTML prototypes'],
    shipped: ['One style guide maintained across Ellucian’s finance product', 'Ellucian’s first mobile experience, appreciated by customers at launch', 'Fontly, as part of the Imaginea team', 'Brand identities and training materials in print'],
    projects: [
      {
        id: 'path',
        title: 'From print to products',
        body: ['Each role added a layer: print and identity, then web, then products with states, then enterprise systems.'],
        viz: <Timeline label="Early career" rows={[
          ['2014 – 15', 'Ellucian · Senior UX Designer', 'Single style guide across modules, the finance module for universities, and the first mobile experience.'],
          ['2012 – 14', 'Imaginea (Pramati) · Visual Designer', 'UX, UI and visual design for web and mobile products; part of the team that built Fontly.'],
          ['2011 – 12', 'Bridge Technologies · Web Designer', 'Web and mobile apps for clients, from design to HTML prototypes.'],
          ['2008 – 11', 'ColorWorks · Project Designer & Marketing', 'Branding and identity for a multicolour press, a design unit, and moving records into a database.'],
          ['2008 – 11', 'CADD Centre · Graphic Designer', 'Sole designer for all training materials in offset print, redrawn engineering drawings, and the website.'],
        ]} />,
      },
      {
        id: 'ellucian',
        title: 'Ellucian: one style guide, held together',
        body: ['Enterprise software for universities was my first real encounter with enterprise-scale complexity, and with how much of it is self-inflicted. I was a key designer on the finance module and the first to design a mobile experience for the product, which customers praised at launch.'],
      },
      {
        id: 'education',
        title: 'Fine Arts, then everything else',
        body: ['My father was a typographic artist, and I was trained in art, design and photography at the Government College of Fine Arts, Chennai.'],
        viz: <Timeline label="Education" rows={[['2009 – 11', 'Master of Fine Arts', 'Design and visual communication, Government College of Fine Arts.'], ['2003 – 07', 'Bachelor of Fine Arts', 'Design and visual communication, Government College of Fine Arts.']]} />,
      },
    ],
    lesson: 'In enterprise software the style guide isn’t a design artefact. It’s a coordination mechanism. It’s how thirty people who will never meet ship something that looks like one product.',
    quote: { text: 'His contributions for Ellucian’s UX Pattern library are commendable.', name: 'Mohan Venkatesh', role: 'Managed RK at Ellucian' },
    colour: '#2B2F36',
  },
]
