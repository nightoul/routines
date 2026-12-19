import { useEffect, useState } from 'react'
import './App.css'
import FoodPage from './pages/FoodPage'
import GearPage from './pages/GearPage'
import { findPedal } from './pages/gear/pedals'
import PedalPage from './pages/gear/PedalPage'
import HomePage from './pages/HomePage'
import EtcHostsPage from './pages/EtcHostsPage'
import MacSetupPage from './pages/MacSetupPage'
import YouleanWorkflowsPage from './pages/YouleanWorkflowsPage'
import { findCatalogueRoute } from './pages/food/catalogues'
import { findRead, readSectionHref, readSections } from './pages/food/reads'
import ReadPage from './pages/food/ReadPage'
import { recipes } from './pages/food/recipes/recipes'
import TabsPage from './pages/TabsPage'
import { findTabsRoute } from './pages/tabs/collections'
import TabPage from './pages/tabs/TabPage'
import SheetsPage from './pages/SheetsPage'
import { findSection } from './pages/sheets/songs'
import CommandsPage from './pages/CommandsPage'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => {
      // A new page starts at the top; Mac setup scrolls to its own sections.
      if (!window.location.hash.startsWith('#mac-setup/')) window.scrollTo({ top: 0, behavior: 'instant' })
      setHash(window.location.hash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // recipes used to be at #recipes/..., now #food/recipes/...
  const recipe = recipes.find((entry) => entry.href === hash.replace(/^#recipes\//, '#food/recipes/'))
  if (recipe) return <recipe.page />
  const read = findRead(hash)
  if (read) return <ReadPage key={`${read.section}/${read.id}`} read={read} />

  if (hash.startsWith('#gear')) {
    const route = findPedal(hash)
    return route ? <PedalPage {...route} /> : <GearPage />
  }
  // the old addresses from before the page was called commands still work: it was audio & video
  // (#audio-video), whisper and qpdf had pages of their own
  if (['#commands', '#audio-video', '#yt-dlp-ffmpeg', '#yt-dlp'].includes(hash)) return <CommandsPage section="yt-dlp" />
  if (['#commands/ffmpeg', '#audio-video/ffmpeg', '#yt-dlp-ffmpeg/ffmpeg', '#trim-convert'].includes(hash)) return <CommandsPage section="ffmpeg" />
  if (['#commands/whisper', '#audio-video/whisper', '#whisper'].includes(hash)) return <CommandsPage section="whisper" />
  if (['#commands/qpdf', '#qpdf'].includes(hash)) return <CommandsPage section="qpdf" />
  if (hash === '#youlean-workflows') return <YouleanWorkflowsPage />
  if (hash.startsWith('#mac-setup')) return <MacSetupPage />
  if (hash === '#etc-hosts') return <EtcHostsPage />
  const readSection = readSections.find((entry) => hash === readSectionHref(entry))
  if (readSection) return <FoodPage section={readSection.id} />
  const catalogue = findCatalogueRoute(hash)
  if (catalogue) return <FoodPage route={catalogue} />
  if (hash.startsWith('#food') || hash.startsWith('#recipes')) return <FoodPage section="recipes" />
  // the artists' sheets used to be a table of the tabs page
  if (hash.startsWith('#sheets') || hash === '#tabs/piano') return <SheetsPage section={findSection(hash)} />
  if (hash.startsWith('#tabs')) {
    const { collection, song } = findTabsRoute(hash)
    return song ? <TabPage collection={collection} song={song} /> : <TabsPage collection={collection} />
  }
  return <HomePage />
}

export default App
