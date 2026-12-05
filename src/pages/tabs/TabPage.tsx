import type { ReactNode } from 'react'
import Page from '../../components/Page'
import { songs, type Song } from './songs'

// "D G D G A D · capo 5 · ♩ = 100", from whatever songs.ts knows about the song;
// a song without a capo says "no capo"
function songDetails({ tuning, capo, bpm }: Song) {
  return [
    tuning,
    capo ? `capo ${capo}` : 'no capo',
    bpm && `♩ = ${bpm}`,
  ].filter(Boolean).join(' · ')
}

function TabPage({ id, children }: { id: string, children?: ReactNode }) {
  const song = songs.find((entry) => entry.id === id)
  if (!song) throw new Error(`No song with id "${id}" in songs.ts`)
  const details = songDetails(song)

  return (
    <Page className="tab-page" mainClassName="tab-content" footer={`tabs / ${song.artist} / ${song.title}`}>
      <a className="recipe-back" href="#tabs">tabs</a>
      <p className="tab-artist">{song.artist}</p>
      <div className="tab-heading">
        {/* title on the left, tuning and capo in the middle, key on the right */}
        <h2 className="tab-title">{song.title}</h2>
        <p className="tab-details">{details}</p>
        <p className="tab-key">key of {song.key ?? '?'}</p>
      </div>
      {children}
    </Page>
  )
}

export default TabPage
