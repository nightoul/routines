import { useEffect, useState } from 'react'
import './App.css'
import HomePage from './pages/HomePage'
import HostsPage from './pages/HostsPage'
import MacSetupPage from './pages/MacSetupPage'
import QpdfPage from './pages/QpdfPage'
import RecipesPage from './pages/RecipesPage'
import { recipes } from './pages/recipes/recipes'
import TabsPage from './pages/TabsPage'
import { songPages } from './pages/tabs/songPages'
import { songs } from './pages/tabs/songs'
import TabPage from './pages/tabs/TabPage'
import TrimConvertPage from './pages/TrimConvertPage'
import WhisperPage from './pages/WhisperPage'
import YtDlpPage from './pages/YtDlpPage'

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
  const song = songs.find((entry) => `#tabs/${entry.id}` === hash)
  if (song) {
    const content = songPages.find((entry) => entry.id === song.id)
    return content ? <content.page /> : <TabPage id={song.id} />
  }

  if (hash === '#yt-dlp') return <YtDlpPage />
  if (hash === '#whisper') return <WhisperPage />
  if (hash === '#qpdf') return <QpdfPage />
  if (hash === '#trim-convert') return <TrimConvertPage />
  if (hash.startsWith('#mac-setup')) return <MacSetupPage />
  if (hash === '#etc-hosts') return <HostsPage />
  if (hash.startsWith('#recipes')) return <RecipesPage />
  if (hash.startsWith('#tabs')) return <TabsPage />
  return <HomePage />
}

export default App
