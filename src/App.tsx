import { useEffect, useState } from 'react'
import './App.css'
import GearPage from './pages/GearPage'
import { findPedal } from './pages/gear/pedals'
import PedalPage from './pages/gear/PedalPage'
import HomePage from './pages/HomePage'
import HostsPage from './pages/HostsPage'
import MacSetupPage from './pages/MacSetupPage'
import QpdfPage from './pages/QpdfPage'
import RecipesPage from './pages/RecipesPage'
import { recipes } from './pages/recipes/recipes'
import TabsPage from './pages/TabsPage'
import { findTabsRoute } from './pages/tabs/collections'
import TabPage from './pages/tabs/TabPage'
import WhisperPage from './pages/WhisperPage'
import YtDlpFfmpegPage from './pages/YtDlpFfmpegPage'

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

  const recipe = recipes.find((entry) => entry.href === hash)
  if (recipe) return <recipe.page />

  if (hash.startsWith('#gear')) {
    const route = findPedal(hash)
    return route ? <PedalPage {...route} /> : <GearPage />
  }
  // #yt-dlp and #trim-convert were separate pages before
  if (hash === '#yt-dlp-ffmpeg' || hash === '#yt-dlp') return <YtDlpFfmpegPage section="yt-dlp" />
  if (hash === '#yt-dlp-ffmpeg/ffmpeg' || hash === '#trim-convert') return <YtDlpFfmpegPage section="ffmpeg" />
  if (hash === '#whisper') return <WhisperPage />
  if (hash === '#qpdf') return <QpdfPage />
  if (hash.startsWith('#mac-setup')) return <MacSetupPage />
  if (hash === '#etc-hosts') return <HostsPage />
  if (hash.startsWith('#recipes')) return <RecipesPage />
  if (hash.startsWith('#tabs')) {
    const { collection, song } = findTabsRoute(hash)
    return song ? <TabPage collection={collection} song={song} /> : <TabsPage collection={collection} />
  }
  return <HomePage />
}

export default App
