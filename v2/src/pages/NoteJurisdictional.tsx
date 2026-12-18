// Ported from the static note-jurisdictional.html. Edit the content here; the static file is no longer the source.
import { Link } from 'react-router-dom'
import { useTitle } from '../components/useTitle'

export default function NoteJurisdictional() {
  useTitle("Design system arguments are jurisdictional · RK")
  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <Link className="crumb" to="/notes">← Field Notes</Link>
          <p className="eyebrow" style={{ marginTop: "14px" }}>August 2026 · 6 min</p>
          <h1>Most design system arguments are jurisdictional</h1>
          <p className="lede">Two designers are arguing about a button colour. Both of them are right. This is the most common meeting in design-systems work, and almost nobody names what's actually happening in it.</p>
        </div>
      </div>
      <section aria-label="Essay">
        <div className="wrap">
          <div className="doc">
            <aside className="rail"><dl><div><dt>Written</dt><dd>August 2026 · 6 min</dd></div><div><dt>Comes from</dt><dd>The Sprinto Product Design Constitution, §12</dd></div></dl>
            <ul className="toc"><li><Link to="/notes">All Field Notes</Link></li><li><Link to="/toolkit">The toolkit</Link></li></ul></aside>
            <div className="prose">
      <p>The argument looks like taste. It isn't. It's a border dispute.</p>
      <h2>Why the argument never resolves</h2>
      <p>One designer is protecting brand coherence. The brand has a signature colour, the product should feel like the brand, primary actions are the most visible thing on the page, so primary actions should carry the brand colour. Every step of that is sound.</p>
      <p>The other is protecting usability. The interface has a language where colour means state. Colouring an action by brand rather than by function breaks that language, and in a dense product breaking it is expensive. Also sound.</p>
      <p>The meeting runs long because both people are answering <em>what do we prefer</em>, and preference has no tiebreak. The question that has an answer is <strong>which layer decides this</strong>.</p>
      <h2>The fix is a written order</h2>
      <p>One section of a governing document. Five items, ranked:</p>
      <div className="callout"><b>The order</b>Safety and accessibility, then usability, then consistency, then brand coherence, then local preference.</div>
      <p>That's it. It isn't clever. Its value is entirely in being written down before the argument rather than improvised during it.</p>
      <p>Now the button conversation takes ninety seconds. Brand coherence sits below usability. The brand colour loses. Nobody's judgement was overruled. The order was applied, and everyone in the room agreed to it in advance.</p>
      <h2>The clause that makes it usable</h2>
      <p>A priority order on its own can feel like a demotion of brand, which is how you lose the brand team's support for the whole system. So the order needs a companion rule:</p>
      <blockquote>When a brand expression weakens usability, translate the brand's intent rather than copying its visual treatment.</blockquote>
      <p>This is the difference between governance and suppression. The brand wanted the product to feel confident and distinctive. Copying the hex was one way there, and it happened to be the expensive one. Translating the intent through density, typography, motion and shape gets the same outcome without spending the colour system to do it.</p>
      <p>The brand team isn't being told no. They're being told <em>not with that particular instrument</em>.</p>
      <h2>Where the order has to live</h2>
      <p>A priority order buried in a slide deck does nothing. It has to sit in a document people cite, not one they half-remember. Three properties make that work.</p>
      <p><strong>It sits above any single project.</strong> If the order lives in a design system's readme, it applies to the design system. If it lives in a constitution above it, it applies to the pattern layer, the internal studio and the brand team too.</p>
      <p><strong>It states ownership boundaries.</strong> For each layer: what it decides, and what it doesn't. Most jurisdictional arguments are really about undeclared boundaries, and the fastest fix is a table with a <em>does not own</em> column.</p>
      <p><strong>It has an inheritance rule.</strong> A lower layer may specialise a higher layer, but must never silently contradict it. The word doing the work is <em>silently</em>. Contradiction is how systems evolve. Contradiction without a marked, reasoned deviation is how they rot.</p>
      <h2>What you actually get</h2>
      <p>The order doesn't make better decisions. It makes decisions <em>cheaper</em>, and cheapness compounds. A team that settles a boundary question in one meeting instead of three has meaningfully more capacity, and the difference shows up as speed nobody can attribute to anything.</p>
      <p>The second effect is better. Once the order exists, people stop bringing the argument. They read it, apply it themselves, and only escalate the genuinely new cases. The document's success metric is how rarely it needs to be invoked.</p>
      <h2>The catch</h2>
      <p>A priority order with no record of use is a PDF. Until you can point at a specific dispute it settled, with names and a date, you've written an intention, not a governance mechanism. The first real citation is worth more than the next five sections.</p>
      </div>
          </div>
        </div>
      </section>
    </>
  )
}
