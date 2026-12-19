// Lazy entry points for the demos. Each demo is its own chunk; the fallbacks ship in the main bundle.
import { lazy } from 'react'
import { LazySection } from './LazySection'
import { AiStateFallback, ForgeLoopFallback, PhoenixIaFallback, PhoenixRulesFallback, TokenFallback } from './Fallbacks'

const AiStateDemo = lazy(() => import('./AiStateDemo'))
const TokenSwitcher = lazy(() => import('./TokenSwitcher'))
const BeforeAfter = lazy(() => import('./BeforeAfter'))
const PhoenixRules = lazy(() => import('./PhoenixRules'))
const ForgeLoop = lazy(() => import('./ForgeLoop'))

export const LazyAiStates = () => (
  <LazySection fallback={<AiStateFallback />}>
    <AiStateDemo />
  </LazySection>
)
export const LazyTokens = () => (
  <LazySection fallback={<TokenFallback />}>
    <TokenSwitcher />
  </LazySection>
)
export const LazyPhoenixIa = () => (
  <LazySection fallback={<PhoenixIaFallback />}>
    <BeforeAfter />
  </LazySection>
)
export const LazyPhoenixRules = () => (
  <LazySection fallback={<PhoenixRulesFallback />}>
    <PhoenixRules />
  </LazySection>
)
export const LazyForgeLoop = () => (
  <LazySection fallback={<ForgeLoopFallback />}>
    <ForgeLoop />
  </LazySection>
)
