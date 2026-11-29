import { useState } from 'react'
import Page from '../components/Page'
import { songs, type Song } from './tabs/songs'

type View = 'artists' | 'table'

const viewKey = 'tabs-view'
const filterKey = 'tabs-artist-filter'

// The view is remembered for good, the artist filter only for the browser tab's session
// (so going to a song and back keeps it). Storage can be blocked; then nothing is remembered.
function read(storage: () => Storage, key: string) {
  try {
    return storage().getItem(key)
  } catch {
    return null
  }
}

function remember(storage: () => Storage, key: string, value: string) {
  try {
    storage().setItem(key, value)
  } catch {
    // not remembered
  }
}

const readView = (): View => read(() => localStorage, viewKey) === 'table' ? 'table' : 'artists'

// "The Notwist" is sorted and filed as "Notwist"
const sortName = (artist: string) => artist.replace(/^the\s+/i, '')

// Instrumentals come before A, under a "♪ instrumental" marker instead of an artist heading
const isInstrumental = (song: Song) => song.artist === 'Instrumental'

const byArtistThenTitle = (a: Song, b: Song) =>
  Number(isInstrumental(b)) - Number(isInstrumental(a))
  || sortName(a.artist).localeCompare(sortName(b.artist))
  || a.title.localeCompare(b.title)

const songHref = (song: Song) => `#tabs/${song.id}`

const twoDigits = (count: number) => String(count).padStart(2, '0')

function groupByLetter(list: Song[]) {
  const letters = new Map<string, Map<string, Song[]>>()
  for (const song of list) {
    const letter = isInstrumental(song) ? '♪ instrumental' : sortName(song.artist)[0].toUpperCase()
    const artists = letters.get(letter) ?? new Map<string, Song[]>()
    artists.set(song.artist, [...(artists.get(song.artist) ?? []), song])
    letters.set(letter, artists)
  }
  return [...letters]
}

function TabsPage() {
  const [view, setView] = useState<View>(readView)
  const [artistQuery, setArtistQuery] = useState(() => read(() => sessionStorage, filterKey) ?? '')
  const sorted = [...songs].sort(byArtistThenTitle)
  const query = artistQuery.trim().toLowerCase()
  const tableSongs = sorted.filter((song) => song.artist.toLowerCase().includes(query))
  const artistCount = new Set(songs.filter((song) => !isInstrumental(song)).map((song) => song.artist)).size

  const choose = (next: View) => {
    setView(next)
    remember(() => localStorage, viewKey, next)
  }

  const filter = (next: string) => {
    setArtistQuery(next)
    remember(() => sessionStorage, filterKey, next)
  }

  const viewSwitch = (
    <div className="tabs-switch" role="group" aria-label="View">
      <button type="button" aria-pressed={view === 'artists'} onClick={() => choose('artists')}>a–z</button>
      <button type="button" aria-pressed={view === 'table'} onClick={() => choose('table')}>table</button>
    </div>
  )

  return (
    <Page className="tabs-page" mainClassName="tabs-content" footer={`tabs / 08 · ${twoDigits(artistCount)} artists / ${twoDigits(songs.length)} songs`}>
      {view === 'artists' && <div className="tabs-toolbar">{viewSwitch}</div>}

      {sorted.length === 0 && <p className="tabs-empty">coming soon</p>}

      {sorted.length > 0 && view === 'artists' && (
        <div className="tabs-index">
          {groupByLetter(sorted).map(([letter, artists]) => (
            <section className="tabs-letter" key={letter}>
              <span>{letter}</span>
              {[...artists].map(([artist, artistSongs]) => (
                <div className="tabs-artist" key={artist}>
                  {artist !== 'Instrumental' && <h2>{artist}</h2>}
                  <ol>
                    {artistSongs.map((song) => (
                      <li key={songHref(song)}><a href={songHref(song)}>{song.title}<span>↗</span></a></li>
                    ))}
                  </ol>
                </div>
              ))}
            </section>
          ))}
        </div>
      )}

      {sorted.length > 0 && view === 'table' && (
        <div className="tabs-table-wrap">
          <table className="tabs-table">
            <thead>
              {/* the view switch and the artist filter share one row, so the filter lines up with the artist column */}
              <tr className="tabs-filter-row">
                <td>{viewSwitch}</td>
                <td>
                  <input
                    className="tabs-filter"
                    type="search"
                    placeholder="filter artist"
                    aria-label="Filter by artist"
                    value={artistQuery}
                    onChange={(event) => filter(event.target.value)}
                  />
                </td>
                <td colSpan={2} />
              </tr>
              <tr><th>song</th><th>artist</th><th>album</th><th>tuning</th></tr>
            </thead>
            <tbody>
              {tableSongs.map((song) => (
                <tr key={songHref(song)}>
                  <td><a href={songHref(song)} title={song.title}>{song.title}</a></td>
                  <td>{song.artist}</td>
                  <td>{song.album ?? '—'}</td>
                  <td>{song.tuning ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {tableSongs.length === 0 && <p className="tabs-empty tabs-no-match">no artist matches “{artistQuery.trim()}”</p>}
        </div>
      )}
    </Page>
  )
}

export default TabsPage
