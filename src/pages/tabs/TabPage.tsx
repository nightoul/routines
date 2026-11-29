import type { ReactNode } from 'react'
import Page from '../../components/Page'
import { songs, type Song } from './songs'

// "Bb major · standard tuning · capo 4 · ♩ = 100", from whatever songs.ts knows about the song
function songMeta({ key, tuning, capo, bpm }: Song) {
  return [
    key,
    tuning && `${tuning} tuning`,
    capo ? `capo ${capo}` : undefined,
    bpm && `♩ = ${bpm}`,
  ].filter(Boolean).join(' · ')
}

function TabPage({ id, children }: { id: string, children?: ReactNode }) {
  const song = songs.find((entry) => entry.id === id)
  if (!song) throw new Error(`No song with id "${id}" in songs.ts`)
  const meta = songMeta(song)

  return (
    <Page className="tab-page" mainClassName="tab-content" footer={`tabs / ${song.artist} / ${song.title}`}>
      <a className="recipe-back" href="#tabs">tabs</a>
      <p className="tab-artist">{song.artist}</p>
      <div className="tab-heading">
        <h2 className="tab-title">{song.title}</h2>
        {meta && <p className="tab-meta">{meta}</p>}
      </div>
      {children}
    </Page>
  )
}

export default TabPage
