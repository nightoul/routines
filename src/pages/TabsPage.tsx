import { useState } from 'react'
import Page from '../components/Page'
import { songs, type Song } from './tabs/songs'

const artistKey = 'tabs-artist-filter'
const tuningKey = 'tabs-tuning-filter'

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

const songHref = (song: Song) => `#tabs/${song.id}`

const twoDigits = (count: number) => String(count).padStart(2, '0')

const sorted = [...songs].sort(byArtistThenTitle)
const tunings = [...new Set(songs.flatMap((song) => song.tuning ?? []))].sort()
const artistCount = new Set(songs.map((song) => song.artist)).size

function TabsPage() {
  const [artistQuery, setArtistQuery] = useState(() => read(artistKey))
  // a tuning that's no longer in songs.ts counts as "all tunings"
  const [tuning, setTuning] = useState(() => {
    const saved = read(tuningKey)
    return tunings.includes(saved) ? saved : ''
  })
  const query = artistQuery.trim().toLowerCase()
  const shown = sorted.filter((song) =>
    song.artist.toLowerCase().includes(query) && (tuning === '' || song.tuning === tuning))

  const filterArtist = (next: string) => {
    setArtistQuery(next)
    remember(artistKey, next)
  }

  const filterTuning = (next: string) => {
    setTuning(next)
    remember(tuningKey, next)
  }

  return (
    <Page className="tabs-page" mainClassName="tabs-content" footer={`tabs / 08 · ${twoDigits(artistCount)} artists / ${twoDigits(songs.length)} songs`}>
      <div className="tabs-table-wrap">
        <table className="tabs-table">
          <thead>
            {/* each filter sits above the column it filters */}
            <tr className="tabs-filter-row">
              <td />
              <td>
                <input
                  className="tabs-filter"
                  type="search"
                  placeholder="filter artist"
                  aria-label="Filter by artist"
                  value={artistQuery}
                  onChange={(event) => filterArtist(event.target.value)}
                />
              </td>
              <td />
              <td>
                <select
                  className="tabs-filter tabs-tuning-filter"
                  aria-label="Filter by tuning"
                  value={tuning}
                  onChange={(event) => filterTuning(event.target.value)}
                >
                  <option value="">all tunings</option>
                  {tunings.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </td>
            </tr>
            <tr><th>song</th><th>artist</th><th>album</th><th>tuning</th></tr>
          </thead>
          <tbody>
            {shown.map((song) => (
              <tr key={songHref(song)}>
                <td><a href={songHref(song)} title={song.title}>{song.title}</a></td>
                <td>{song.artist}</td>
                <td>{song.album ?? '—'}</td>
                <td>{song.tuning ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="tabs-no-match">no songs match these filters</p>}
      </div>
    </Page>
  )
}

export default TabsPage
