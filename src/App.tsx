import { useEffect, useState } from 'react'
import './App.css'
import FoodPage from './pages/FoodPage'
import GearPage from './pages/GearPage'
import { findPedal } from './pages/gear/pedals'
import PedalPage from './pages/gear/PedalPage'
import HomePage from './pages/HomePage'
import HostsPage from './pages/HostsPage'
import MacSetupPage from './pages/MacSetupPage'
import QpdfPage from './pages/QpdfPage'
import { findChapter } from './pages/food/herbs/chapters'
import { findHerb } from './pages/food/herbs/herbs'
import { findRead } from './pages/food/reads/reads'
import ReadPage from './pages/food/reads/ReadPage'
import { recipes } from './pages/food/recipes/recipes'
import TabsPage from './pages/TabsPage'
import { findTabsRoute } from './pages/tabs&sheets/collections'
import TabPage from './pages/tabs&sheets/TabPage'
import WhisperPage from './pages/WhisperPage'
import AudioVideoPage from './pages/AudioVideoPage'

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
  if (read) return <ReadPage read={read} />

  if (hash.startsWith('#gear')) {
    const route = findPedal(hash)
    return route ? <PedalPage {...route} /> : <GearPage />
  }
  // the old addresses from before the page was called audio & video still work
  if (['#audio-video', '#yt-dlp-ffmpeg', '#yt-dlp'].includes(hash)) return <AudioVideoPage section="yt-dlp" />
  if (['#audio-video/ffmpeg', '#yt-dlp-ffmpeg/ffmpeg', '#trim-convert'].includes(hash)) return <AudioVideoPage section="ffmpeg" />
  if (hash === '#whisper') return <WhisperPage />
  if (hash === '#qpdf') return <QpdfPage />
  if (hash.startsWith('#mac-setup')) return <MacSetupPage />
  if (hash === '#etc-hosts') return <HostsPage />
  if (hash === '#food/reads') return <FoodPage section="reads" />
  if (hash.startsWith('#food/herbs')) return <FoodPage section="herbs" herb={findHerb(hash)} chapter={findChapter(hash)} />
  if (hash.startsWith('#food') || hash.startsWith('#recipes')) return <FoodPage section="recipes" />
  if (hash.startsWith('#tabs')) {
    const { collection, song } = findTabsRoute(hash)
    return song ? <TabPage collection={collection} song={song} /> : <TabsPage collection={collection} />
  }
  return <HomePage />
}

export default App
