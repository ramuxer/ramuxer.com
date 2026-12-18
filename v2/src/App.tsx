import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Header } from './components/Shell'
import { useRailSpy } from './components/useRailSpy'
import Home from './pages/Home'
import Work from './pages/Work'
import Flagship from './pages/Flagship'
import Sprintox from './pages/Sprintox'
import AskAi from './pages/AskAi'
import DesignSystem from './pages/DesignSystem'
import DesignOrg from './pages/DesignOrg'
import Earlier from './pages/Earlier'
import Lead from './pages/Lead'
import Workbench from './pages/Workbench'
import Notes from './pages/Notes'
import NoteAiUx from './pages/NoteAiUx'
import NoteJurisdictional from './pages/NoteJurisdictional'
import NoteMemory from './pages/NoteMemory'
import NotePromotion from './pages/NotePromotion'
import Toolkit from './pages/Toolkit'
import Path from './pages/Path'
import About from './pages/About'
import WorkWithMe from './pages/WorkWithMe'
import NotFound from './pages/NotFound'
import CaseStudy from './components/CaseStudy'
import { forge, neogrid, orbit, phoenix } from './studies'

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // New pages start at the top instantly; smooth scrolling is only for in-page jumps.
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  useRailSpy(pathname)
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/phoenix" element={<CaseStudy key="phoenix" s={phoenix} next={['NeoGrid: a kit that grew with the product', '/work/neogrid']} />} />
          <Route path="/work/neogrid" element={<CaseStudy key="neogrid" s={neogrid} prev={['Phoenix: a home that tells you what’s next', '/work/phoenix']} next={['Forge Studio: forge it before we build it', '/work/forge']} />} />
          <Route path="/work/forge" element={<CaseStudy key="forge" s={forge} prev={['NeoGrid: a kit that grew with the product', '/work/neogrid']} next={['Sprinto Orbit: from a charter to a decision', '/work/orbit']} />} />
          <Route path="/work/orbit" element={<CaseStudy key="orbit" s={orbit} prev={['Forge Studio: forge it before we build it', '/work/forge']} next={['Three streams and a stack', '/work/three-streams-and-a-stack']} />} />
          <Route path="/work/three-streams-and-a-stack" element={<Flagship />} />
          <Route path="/work/sprintox" element={<Sprintox />} />
          <Route path="/work/ask-ai" element={<AskAi />} />
          <Route path="/work/design-system" element={<DesignSystem />} />
          <Route path="/work/design-org" element={<DesignOrg />} />
          <Route path="/work/earlier" element={<Earlier />} />
          <Route path="/lead" element={<Lead />} />
          <Route path="/workbench" element={<Workbench />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/ai-ux-behaviour" element={<NoteAiUx />} />
          <Route path="/notes/jurisdictional" element={<NoteJurisdictional />} />
          <Route path="/notes/institutional-memory" element={<NoteMemory />} />
          <Route path="/notes/promotion" element={<NotePromotion />} />
          <Route path="/toolkit" element={<Toolkit />} />
          <Route path="/path" element={<Path />} />
          <Route path="/about" element={<About />} />
          <Route path="/work-with-me" element={<WorkWithMe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
