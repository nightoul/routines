import Chooser from '../components/Chooser'
import { useFilter } from '../components/useFilter'
import Page from '../components/Page'
import { collectionHref, collections, songHref, type Collection } from './tabs/collections'
import type { Song } from './tabs/song'

// "The Notwist" is sorted as "Notwist"
const sortName = (artist: string) => artist.replace(/^the\s+/i, '')

const byArtistThenTitle = (a: Song, b: Song) =>
  sortName(a.artist).localeCompare(sortName(b.artist)) || a.title.localeCompare(b.title)

const twoDigits = (count: number) => String(count).padStart(2, '0')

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

  if (sorted.length === 0) return <p className="empty-note">no songs yet</p>

  return (
    <div className="data-table-wrap">
      <table className="data-table song-table">
        <thead>
          {/* each filter sits above the column it filters */}
          <tr className="filter-row">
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
      {shown.length === 0 && <p className="empty-note">no songs match these filters</p>}
    </div>
  )
}

function TabsPage({ collection }: { collection: Collection }) {
  const artistCount = new Set(collection.songs.map((song) => song.artist)).size

  return (
    <Page className="table-page" mainClassName="table-content" footer={`tabs & sheets / 07 · ${twoDigits(artistCount)} artists / ${twoDigits(collection.songs.length)} songs`}>
      <nav className="page-switch" aria-label="Tables">
        {collections.map((entry) => (
          <a key={entry.id} href={collectionHref(entry)} aria-current={entry === collection ? 'page' : undefined}>{entry.name}</a>
        ))}
      </nav>
      <SongTable key={collection.id} collection={collection} />
    </Page>
  )
}

export default TabsPage
