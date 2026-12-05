import { useState } from 'react'
import Page from '../components/Page'
import { collectionHref, collections, songHref, type Collection } from './tabs/collections'
import type { Song } from './tabs/song'

// The filters are remembered for the browser tab's session, so going to a song and back keeps
// them. Storage can be blocked; then nothing is remembered.
function read(key: string) {
  try {
    return sessionStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}

function remember(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    // not remembered
  }
}

// "The Notwist" is sorted as "Notwist"
const sortName = (artist: string) => artist.replace(/^the\s+/i, '')

const byArtistThenTitle = (a: Song, b: Song) =>
  sortName(a.artist).localeCompare(sortName(b.artist)) || a.title.localeCompare(b.title)

const twoDigits = (count: number) => String(count).padStart(2, '0')

// A remembered filter, '' meaning "all". A saved value that's no longer among the options
// (the song was removed) also counts as "all".
function useFilter(key: string, options: string[]) {
  const [value, setValue] = useState(() => {
    const saved = read(key)
    return options.includes(saved) ? saved : ''
  })
  const choose = (next: string) => {
    setValue(next)
    remember(key, next)
  }
  return [value, choose] as const
}

type ChooserProps = { label: string, all: string, options: string[], value: string, onChoose: (value: string) => void }

function Chooser({ label, all, options, value, onChoose }: ChooserProps) {
  return (
    <div className="tabs-chooser">
      {value && <button type="button" className="tabs-reset" aria-label={`Show ${all}`} onClick={() => onChoose('')}>reset ×</button>}
      <select className="tabs-filter" aria-label={label} value={value} onChange={(event) => onChoose(event.target.value)}>
        <option value="">{all}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  )
}

// One collection's table. TabsPage remounts it (key) when the collection changes, so each
// collection reads its own remembered filters.
function SongTable({ collection }: { collection: Collection }) {
  const sorted = [...collection.songs].sort(byArtistThenTitle)
  const artists = [...new Set(sorted.map((song) => song.artist))]
  const tunings = [...new Set(sorted.flatMap((song) => song.tuning ?? []))].sort()
  const [artist, setArtist] = useFilter(`tabs-${collection.id}-artist`, artists)
  const [tuning, setTuning] = useFilter(`tabs-${collection.id}-tuning`, tunings)
  const shown = sorted.filter((song) =>
    (artist === '' || song.artist === artist) && (tuning === '' || song.tuning === tuning))

  if (sorted.length === 0) return <p className="tabs-no-match">no songs yet</p>

  return (
    <div className="tabs-table-wrap">
      <table className="tabs-table">
        <thead>
          {/* each filter sits above the column it filters */}
          <tr className="tabs-filter-row">
            <td />
            <td><Chooser label="Filter by artist" all="all artists" options={artists} value={artist} onChoose={setArtist} /></td>
            <td />
            {collection.guitar && <td><Chooser label="Filter by tuning" all="all tunings" options={tunings} value={tuning} onChoose={setTuning} /></td>}
          </tr>
          <tr><th>song</th><th>artist</th><th>album</th>{collection.guitar && <th>tuning</th>}</tr>
        </thead>
        <tbody>
          {shown.map((song) => (
            <tr key={song.id}>
              <td><a href={songHref(collection, song)} title={song.title}>{song.title}</a></td>
              <td>{song.artist}</td>
              <td>{song.album ?? '—'}</td>
              {collection.guitar && <td>{song.tuning ?? '—'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && <p className="tabs-no-match">no songs match these filters</p>}
    </div>
  )
}

function TabsPage({ collection }: { collection: Collection }) {
  const artistCount = new Set(collection.songs.map((song) => song.artist)).size

  return (
    <Page className="tabs-page" mainClassName="tabs-content" footer={`tabs & sheets / 08 · ${twoDigits(artistCount)} artists / ${twoDigits(collection.songs.length)} songs`}>
      <nav className="tabs-switch" aria-label="Tables">
        {collections.map((entry) => (
          <a key={entry.id} href={collectionHref(entry)} aria-current={entry === collection ? 'page' : undefined}>{entry.name}</a>
        ))}
      </nav>
      <SongTable key={collection.id} collection={collection} />
    </Page>
  )
}

export default TabsPage
