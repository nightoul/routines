import { useEffect, useState } from 'react'
import FoodModule from './modules/FoodModule'
import GearModule from './modules/GearModule'
import { findPedal } from './modules/gear/pedals'
import PedalPage from './modules/gear/PedalPage'
import HomePage from './modules/HomePage'
import EtcHostsModule from './modules/EtcHostsModule'
import MacSetupModule from './modules/MacSetupModule'
import YouleanWorkflowsModule from './modules/YouleanWorkflowsModule'
import { findCatalogueRoute } from './modules/food/catalogues'
import { findRead, readSectionHref, readSections } from './modules/food/reads'
import ReadPage from './modules/food/ReadPage'
import { recipes } from './modules/food/recipes/recipes'
import TabsModule from './modules/TabsModule'
import { findTabsRoute } from './modules/tabs/collections'
import TabPage from './modules/tabs/TabPage'
import SheetsModule from './modules/SheetsModule'
import { findSection } from './modules/sheets/songs'
import CommandsModule from './modules/CommandsModule'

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
    return route ? <PedalPage {...route} /> : <GearModule />
  }
  // the old addresses from before the module was called commands still work: it was audio & video
  // (#audio-video), whisper and qpdf were modules of their own
  if (['#commands', '#audio-video', '#yt-dlp-ffmpeg', '#yt-dlp'].includes(hash)) return <CommandsModule section="yt-dlp" />
  if (['#commands/ffmpeg', '#audio-video/ffmpeg', '#yt-dlp-ffmpeg/ffmpeg', '#trim-convert'].includes(hash)) return <CommandsModule section="ffmpeg" />
  if (['#commands/whisper', '#audio-video/whisper', '#whisper'].includes(hash)) return <CommandsModule section="whisper" />
  if (['#commands/qpdf', '#qpdf'].includes(hash)) return <CommandsModule section="qpdf" />
  if (hash === '#youlean-workflows') return <YouleanWorkflowsModule />
  if (hash.startsWith('#mac-setup')) return <MacSetupModule />
  if (hash === '#etc-hosts') return <EtcHostsModule />
  const readSection = readSections.find((entry) => hash === readSectionHref(entry))
  if (readSection) return <FoodModule section={readSection.id} />
  const catalogue = findCatalogueRoute(hash)
  if (catalogue) return <FoodModule route={catalogue} />
  if (hash.startsWith('#food') || hash.startsWith('#recipes')) return <FoodModule section="recipes" />
  // the artists' sheets used to be a table of the tabs page
  if (hash.startsWith('#sheets') || hash === '#tabs/piano') return <SheetsModule section={findSection(hash)} />
  if (hash.startsWith('#tabs')) {
    const { collection, song } = findTabsRoute(hash)
    return song ? <TabPage collection={collection} song={song} /> : <TabsModule collection={collection} />
  }
  return <HomePage />
}

export default App
