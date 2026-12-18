// Ported from the static work-with-me.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function WorkWithMe() {
  useTitle("Work with me · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/">← Home</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>Work with me</p>
          <h1>For teams where the software is hard and trust matters.</h1>
          <p className="lede">I'm open to design leadership roles, and to advisory work with teams building AI-native B2B products. Here's where I'm most useful.</p>
        </div>
      </div>
      <section aria-label="Where I help">
        <div className="wrap">
          <div className="tools">
            <article className="tool" id="ai-ux"><h3>AI UX that earns trust</h3><p className="use"><b>Use it when</b>Your AI features demo well but don't get used, or users don't trust what they do.</p><ul><li>Map your AI surfaces against the nine stages of an AI action and find the missing ones</li><li>Give every surface an automation class and the interface it requires</li><li>Set measures for AI quality: explanations shipped, override rate, time saved</li></ul><p className="fine">From the work behind <Link to="/work/sprintox">SprintoX</Link> and <Link to="/work/ask-ai">Ask AI</Link>.</p></article>
            <article className="tool" id="system"><h3>A design system that decides</h3><p className="use"><b>Use it when</b>Your design system has components but arguments still don't end, or AI tools ignore it.</p><ul><li>A written conflict order and ownership boundaries for each layer</li><li>Brand values as raw tokens, product behaviour as meaning-based tokens</li><li>A system AI agents can read and build with</li></ul><p className="fine">From the work behind <Link to="/work/design-system">NeoGrid and the stack</Link>.</p></article>
            <article className="tool" id="org"><h3>A design org that scales without you</h3><p className="use"><b>Use it when</b>Design is busy but its impact isn't visible, or everything routes through one leader.</p><ul><li>Streams with different definitions of good</li><li>An ownership ladder and the baseline questions</li><li>A research loop that runs on its own</li></ul><p className="fine">From the work behind <Link to="/work/design-org">the Sprinto design org</Link>.</p></article>
            <article className="tool" id="roles"><h3>Full-time leadership roles</h3><p className="use"><b>Use it when</b>You're hiring a head of design or design director who still builds.</p><p>I lead from inside the work: strategy, team design and hands-on prototypes in code. The <Link to="/about#resume">résumé</Link> has the details.</p></article>
          </div>
        </div>
      </section>
      <section aria-labelledby="start-h">
        <div className="wrap">
          <div className="section-head"><h2 id="start-h">How it starts</h2><p>Email me with what you're building and where it's stuck. A short note is plenty.</p></div>
        </div>
      </section>
    </>
  )
}
