// Ported from the static about.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'
import { BigSection, Farm } from '../components/redesign'

export default function About() {
  useTitle("About · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>About</p>
          <h1>Ramamoorthy Kumar. Most people call me RK.</h1>
          <p className="lede">I lead product design for complex B2B systems, where trust and operational depth matter more than polish. I'm from Chennai, self-taught in software, with a Fine Arts foundation.</p>
        </div>
      </div>
      <section aria-labelledby="story-h">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Based in</dt><dd>Chennai, India</dd></div><div><dt>Now</dt><dd>Principal Product Designer, Sprinto</dd></div><div><dt>Education</dt><dd>BFA and MFA, Visual Communication and Design, University of Madras</dd></div></dl></aside>
            <div className="prose">
              <h2 id="story-h">The short version</h2>
              <p>My father was a typographic artist. That's where the craft obsession comes from.</p>
              <p>20+ years in, the work has changed shape three times. I started in graphic design and web. Then SaaS platforms and design systems. Now: systems that reason, act, and have to earn a customer's trust before they're allowed to act on their behalf.</p>
              <p>What I believe, after all of it:</p>
              <ul>
                <li>A design system isn't a component library. It's an organizational decision system.</li>
                <li>Autonomy is a confidence-management problem. The interface should stay quiet when confidence is high, and surface context, control and recourse when risk goes up.</li>
                <li>AI makes designers faster. It doesn't automatically make products better. It raises the bar on product judgment.</li>
              </ul>
              <p>Outside work: aquascaping, woodworking, and too many pets. Same attention to detail, different medium.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="said" aria-labelledby="said-h">
        <div className="wrap">
          <div className="section-head"><h2 id="said-h">What people say</h2><p>From LinkedIn recommendations and my team. <a className="more" href="https://www.linkedin.com/in/ramuxer/" target="_blank" rel="noopener">Full recommendations on LinkedIn →</a></p></div>
          <div className="quotes">
            <blockquote className="q"><p>Ram is an exceptional design leader who brings together strong creative vision, user empathy, and a deep understanding of how design drives business outcomes. … What truly sets Ram apart is his ability to balance craft and strategy.</p><cite><b>Goutham Joshi</b>Managed RK at Sprouts.ai, Dec 2025</cite></blockquote>
            <blockquote className="q"><p>The most skilled yet most humble designer I have known since 2017.</p><cite><b>Prashant Kothari Jain</b>First PM hire at Chargebee, Aug 2024</cite></blockquote>
            <blockquote className="q"><p>He enabled me to move from IC work to leading pods. That space to grow was created by him.</p><cite><b>Utkarsh Bhandari</b>Designer on RK's team at Sprinto</cite></blockquote>
          </div>
        </div>
      </section>
      <BigSection id="off-the-clock" title="Off the clock">
        <Farm />
      </BigSection>

      <section id="resume" aria-labelledby="resume-h">
        <div className="wrap">
          <div className="section-head"><h2 id="resume-h">Résumé</h2><p>Design leader for AI-native products and design systems in B2B SaaS. Built 4+ design systems from scratch and mentored 30+ designers.</p></div>
          <div className="table-scroll"><table><thead><tr><th scope="col">Years</th><th scope="col">Company</th><th scope="col">Role</th></tr></thead><tbody><tr><td><span className="yrs">Aug 2024 – now</span></td><td><b>Sprinto</b></td><td>Principal Product Designer · 8 designers</td></tr><tr><td><span className="yrs">Jul 2023 – Jul 2024</span></td><td><b>Sprouts.ai</b></td><td>Head of Design, Product &amp; Marketing</td></tr><tr><td><span className="yrs">Mar 2022 – Jul 2023</span></td><td><b>Birdeye</b></td><td>Principal Product Designer</td></tr><tr><td><span className="yrs">Nov 2021 – Mar 2022</span></td><td>Career break</td><td>Personal goals</td></tr><tr><td><span className="yrs">May 2020 – Nov 2021</span></td><td><b>Yubi (CredAvenue)</b></td><td>VP Design</td></tr><tr><td><span className="yrs">Apr 2015 – May 2020</span></td><td><b>Chargebee</b></td><td>Lead User Interface Designer</td></tr><tr><td><span className="yrs">Aug 2014 – Mar 2015</span></td><td><b>Ellucian</b></td><td>Senior UX Designer</td></tr><tr><td><span className="yrs">2012 – 2014</span></td><td><b>Imaginea</b></td><td>Visual Designer</td></tr><tr><td><span className="yrs">2008 – 2012</span></td><td>Bridge Technologies, ColorWorks, CADD Centre and agencies</td><td>Web, graphic and marketing design</td></tr></tbody></table></div>
          <div className="bench" style={{ marginTop: "40px" }}>
            <div className="bench-item"><span className="eyebrow">Design leadership</span><ul><li>Team building and mentoring</li><li>Design org strategy and operating models</li><li>Hiring and career growth</li><li>DesignOps</li></ul></div>
            <div className="bench-item"><span className="eyebrow">AI and product</span><ul><li>AI-native and agentic UX</li><li>Human-in-the-loop trust design</li><li>AI-assisted design workflows</li><li>0 to 1 product design, PLG, B2B SaaS</li></ul></div>
            <div className="bench-item"><span className="eyebrow">Systems and craft</span><ul><li>Design systems and tokens</li><li>Interaction design and information architecture</li><li>Brand and visual identity</li><li>Prototyping in code</li></ul></div>
          </div>
        </div>
      </section>
    </>
  )
}
