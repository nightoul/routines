import { useState } from 'react'
import Page from '../components/Page'
import { songs, type Song } from './tabs/songs'

type View = 'artists' | 'table'

const storageKey = 'tabs-view'

function readView(): View {
  try {
    return localStorage.getItem(storageKey) === 'table' ? 'table' : 'artists'
  } catch {
    return 'artists'
  }
}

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
  const sorted = [...songs].sort(byArtistThenTitle)
  const artistCount = new Set(songs.filter((song) => !isInstrumental(song)).map((song) => song.artist)).size

  const choose = (next: View) => {
    setView(next)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // the choice just won't be remembered
    }
  }

  return (
    <Page className="tabs-page" mainClassName="tabs-content" footer={`tabs / 08 · ${twoDigits(artistCount)} artists / ${twoDigits(songs.length)} songs`}>
      <div className="tabs-switch" role="group" aria-label="View">
        <button type="button" aria-pressed={view === 'artists'} onClick={() => choose('artists')}>a–z</button>
        <button type="button" aria-pressed={view === 'table'} onClick={() => choose('table')}>table</button>
      </div>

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
            <thead><tr><th>song</th><th>artist</th><th>tuning</th><th>key</th><th>capo</th><th>bpm</th></tr></thead>
            <tbody>
              {sorted.map((song) => (
                <tr key={songHref(song)}>
                  <td><a href={songHref(song)}>{song.title}</a></td>
                  <td>{song.artist}</td>
                  <td>{song.tuning ?? '—'}</td>
                  <td>{song.key ?? '—'}</td>
                  <td>{song.capo ?? '—'}</td>
                  <td>{song.bpm ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Page>
  )
}

export default TabsPage
