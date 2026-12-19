// Hero career cards (RK's design, 2026-12-19). Five tinted cards under the hero CTAs.
import { Link } from 'react-router-dom'
import { Label } from '../ui'

const systems = [
  { name: 'Chargebee', file: 'chargebee.svg' },
  { name: 'Yubi', file: 'yubi.png' },
  { name: 'Sprouts.ai', file: 'sprouts.png' },
  { name: 'Sprinto', file: 'sprinto.png' },
]

export function CareerCards() {
  return (
    <ul className="career-cards" aria-label="Career at a glance">
      <li className="cc cc-years">
        <h2>20+ years of crafting.</h2>
        <p>Across 20+ years of crafting, I have evolved from a</p>
        <p className="cc-path">
          <em>Graphic Designer</em>
          <span aria-hidden="true">↓</span>
          <span className="sr-only">to</span>
          <em>Design Leader</em>
        </p>
        <p>helping organisations build AI-first products.</p>
        <Link className="cc-link" to="/path">View journey ↓</Link>
      </li>
      <li className="cc cc-mentor">
        <h2>30+ designers</h2>
        <p>I mentored and grew designers at different levels and roles, making sure they had the support they needed to thrive.</p>
      </li>
      <li className="cc cc-ladder">
        <h2>IC → VP</h2>
        <p>I led teams and got my hands dirty on projects at every level.</p>
      </li>
      <li className="cc cc-companies">
        <h2>7 companies</h2>
        <p>Led product design across:</p>
        <p className="cc-domains">SaaS · Fintech · AI · GRC</p>
      </li>
      <li className="cc cc-systems">
        <h2>4+ design systems built from scratch.</h2>
        <p>
          Delivery time 6 mo → 8 wks at Chargebee. <Label kind="measured" />
        </p>
        <ul className="cc-logos" aria-label="Design systems built at">
          {systems.map((s) => (
            <li key={s.name}>
              <img src={`/logos/${s.file}`} alt={s.name} title={s.name} />
            </li>
          ))}
        </ul>
      </li>
    </ul>
  )
}
