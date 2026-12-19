// Static versions of the demos: shown before a demo's chunk loads, and if it never does.
import { aiStates, forgeLoop, phoenixAfter, phoenixBefore } from './content'
import { Label } from '../ui'

export function AiStateFallback() {
  return (
    <ol className="demo-fallback">
      {aiStates.map((s) => (
        <li key={s.id}>
          <b>{s.name}.</b> {s.line}
        </li>
      ))}
    </ol>
  )
}

export function TokenFallback() {
  return (
    <p className="demo-fallback">
      One component, three token switches: theme (light, dark), density (comfortable, compact) and radius (sharp, soft, round). The component code stays the same;
      only the tokens change.
    </p>
  )
}

export function PhoenixIaFallback() {
  return (
    <div className="demo-fallback ba-static">
      <div>
        <b>Before: 259 routes</b> <Label kind="prototype" />
        <p>{phoenixBefore.join(' · ')}</p>
      </div>
      <div>
        <b>After: 4 destinations</b> <Label kind="prototype" />
        <p>{phoenixAfter.join(' · ')}</p>
      </div>
    </div>
  )
}

export function PhoenixRulesFallback() {
  return (
    <ul className="demo-fallback">
      <li><b>Five states per widget.</b> Ready, Loading, Couldn’t load, Empty and All done, so nothing ever just goes blank.</li>
      <li><b>AI that cites.</b> Figures only enter a sentence with their source attached; a figure with no source is refused.</li>
      <li><b>A person decides.</b> A reassign shows the diff first; confirm stays off until you’ve read it, and decided rows never move.</li>
    </ul>
  )
}

export function ForgeLoopFallback() {
  return (
    <ol className="demo-fallback">
      {forgeLoop.map((s) => (
        <li key={s.id}>
          <b>{s.name}.</b> {s.q}
        </li>
      ))}
    </ol>
  )
}
