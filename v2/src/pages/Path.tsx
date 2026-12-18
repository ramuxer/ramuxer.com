// Ported from the static path.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function Path() {
  useTitle("Path · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Path · For designers starting out</p>
          <h1>From laying out pages to designing systems that act on their own.</h1>
          <p className="lede">I'm self-taught in software, from a Fine Arts foundation. My father was a typographic artist. Here's the route, with the one lesson each stage gave me.</p>
        </div>
      </div>
      <section aria-label="Stages">
        <div className="wrap">
          <ol className="stages"><li className="stage"><span className="yrs">2003–11</span><div><h3>Fine Arts, then graphic design</h3><p className="where">BFA and MFA in visual communication. Ad agencies in Chennai.</p></div><p className="lesson">Nothing has taught me more about hierarchy than laying out a page with no interaction to hide behind.</p></li><li className="stage"><span className="yrs">2011–14</span><div><h3>Web and interface design</h3><p className="where">Bridge Technologies, Imaginea. Front-end, HTML prototypes, visual design.</p></div><p className="lesson">A design which can't be built isn't a design. Interfaces have states, and states multiply.</p></li><li className="stage"><span className="yrs">2014–15</span><div><h3>Enterprise UX</h3><p className="where">Ellucian, senior UX designer.</p></div><p className="lesson">In enterprise software the style guide is a coordination mechanism. It's how thirty people who never meet ship one product.</p></li><li className="stage"><span className="yrs">2015–20</span><div><h3>Design systems</h3><p className="where">Chargebee, employee #43, lead UI designer.</p></div><p className="lesson">The hardest B2B design problems are modelling problems. Get the object model wrong and no interface work saves you.</p></li><li className="stage"><span className="yrs">2020–21</span><div><h3>Building a design function</h3><p className="where">Yubi (CredAvenue), VP Design.</p></div><p className="lesson">Make research and UX writing named disciplines. It changes what the company thinks design is for.</p></li><li className="stage"><span className="yrs">2022–24</span><div><h3>0-to-1 products and a system from zero</h3><p className="where">Birdeye, principal designer. Sprouts.ai, head of design.</p></div><p className="lesson">Tokens don't make designs better. They change the conversation from pixel values to intent.</p></li><li className="stage"><span className="yrs">2024–now</span><div><h3>AI-native products and design orgs</h3><p className="where">Sprinto, product design leadership.</p></div><p className="lesson">Most UX problems are information-architecture problems in disguise.</p></li></ol>
        </div>
      </section>
      <section aria-labelledby="advice-h">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Next</dt><dd><Link className="more" to="/toolkit">Open the toolkit →</Link></dd></div><div><dt>Read</dt><dd><Link className="more" to="/notes">Field Notes →</Link></dd></div></dl></aside>
            <div className="prose">
              <h2 id="advice-h">If you're starting out</h2>
              <p>Three things I'd point any new designer at, all from the stages above.</p>
              <ul>
                <li><strong>Learn hierarchy on paper first.</strong> Typography and layout with nothing to click are the fastest teacher of what matters on a screen.</li>
                <li><strong>Own a bigger question every year.</strong> Use the <Link to="/toolkit#ladder">ownership ladder</Link>: a solution, then a workflow, then a problem, then a business outcome.</li>
                <li><strong>Write your work down with how you know it worked.</strong> The <Link to="/toolkit#template">case-study template</Link> is the one I use on this site.</li>
              </ul>
              <p>Craft is a trust signal, not a finishing step. That's as true in your first job as it is in mine.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
