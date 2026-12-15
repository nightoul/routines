import Chooser from '../components/Chooser'
import { useFilter } from '../components/useFilter'
import Page from '../components/Page'
import { twoDigits } from '../components/twoDigits'
import { collectionHref, collections, songHref, type Collection } from './tabs&sheets/collections'
import type { Song } from './tabs&sheets/song'

// "The Notwist" is sorted as "Notwist"
const sortName = (artist: string) => artist.replace(/^the\s+/i, '')

const byArtistThenTitle = (a: Song, b: Song) =>
  sortName(a.artist).localeCompare(sortName(b.artist)) || a.title.localeCompare(b.title, undefined, { numeric: true })

const extension = (name: string) => name.slice(name.lastIndexOf('.') + 1)

// A song's title: a link to its page. In a collection without pages it is plain text, followed
// by one download button for each of the song's files.
function SongTitle({ collection, song }: { collection: Collection, song: Song }) {
  if (!collection.filesOnly) return <a href={songHref(collection, song)} title={song.title}>{song.title}</a>

  const files = song.files ?? []
  return (
    <div className="song-files">
      <span className={files.length === 0 ? 'song-without-files' : undefined} title={files.length === 0 ? 'no files yet' : song.title}>{song.title}</span>
      {files.map((file) => {
        // the type alone says which file it is, unless the song has two of that type
        const type = extension(file.name)
        const label = files.filter((other) => extension(other.name) === type).length > 1 ? file.name : `.${type === 'mscz' ? 'ms' : type}`
        return <a key={file.name} className="song-download" href={file.url} download={file.name} title={`download ${file.name}`}>↓ {label}</a>
      })}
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
              <td><SongTitle collection={collection} song={song} /></td>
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
    <Page className="table-page tabs-page" mainClassName="table-content" footer={`tabs & sheets / 07 · ${twoDigits(artistCount)} artists / ${twoDigits(collection.songs.length)} songs`}>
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
