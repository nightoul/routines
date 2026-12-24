import Chooser from './Chooser'
import { useFilter } from './useFilter'
import type { Song } from '../modules/tabs/song'

// "The Notwist" is sorted as "Notwist"
const sortName = (artist: string) => artist.replace(/^the\s+/i, '')

const byArtistThenTitle = (a: Song, b: Song) =>
  sortName(a.artist).localeCompare(sortName(b.artist)) || a.title.localeCompare(b.title, undefined, { numeric: true })

const extension = (name: string) => name.slice(name.lastIndexOf('.') + 1)

// A song's title: a link to its page. A song without one (songHref left out) is plain text,
// followed by one download button for each of its files.
function SongTitle({ song, songHref }: { song: Song, songHref?: (song: Song) => string }) {
  if (songHref) return <a href={songHref(song)} title={song.title}>{song.title}</a>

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

type Props = {
  id: string // the table's own name, under which its filters are remembered
  songs: Song[]
  songHref?: (song: Song) => string
  byArtist?: boolean // shows artist and album
  guitar?: boolean // shows tuning
  byKey?: boolean // shows key
}

// A table of songs. Give it a key that changes with the table, so that each one reads its own
// remembered filters.
function SongTable({ id, songs, songHref, byArtist = false, guitar = false, byKey = false }: Props) {
  const sorted = [...songs].sort(byArtistThenTitle)
  const artists = [...new Set(sorted.map((song) => song.artist))]
  const tunings = [...new Set(sorted.flatMap((song) => song.tuning ?? []))].sort()
  const keys = [...new Set(sorted.flatMap((song) => song.key ?? []))].sort()
  const [artist, setArtist] = useFilter(`${id}-artist`, artists)
  const [tuning, setTuning] = useFilter(`${id}-tuning`, tunings)
  const [key, setKey] = useFilter(`${id}-key`, keys)
  const shown = sorted.filter((song) =>
    (artist === '' || song.artist === artist) && (tuning === '' || song.tuning === tuning) && (key === '' || song.key === key))

  if (sorted.length === 0) return <p className="empty-note">no songs yet</p>

  return (
    <div className="data-table-wrap">
      <table className={`data-table song-table${byArtist ? '' : ' titles-only'}${byKey ? ' with-key' : ''}`}>
        <thead>
          {/* each filter sits above the column it filters */}
          {(byArtist || byKey) && (
            <tr className="filter-row">
              <td />
              {byArtist && <><td><Chooser label="Filter by artist" all="all artists" options={artists} value={artist} onChoose={setArtist} /></td><td /></>}
              {guitar && <td><Chooser label="Filter by tuning" all="all tunings" options={tunings} value={tuning} onChoose={setTuning} /></td>}
              {byKey && <td><Chooser label="Filter by key" all="all keys" options={keys} value={key} onChoose={setKey} /></td>}
            </tr>
          )}
          <tr><th>song</th>{byArtist && <><th>artist</th><th>album</th></>}{guitar && <th>tuning</th>}{byKey && <th>key</th>}</tr>
        </thead>
        <tbody>
          {shown.map((song) => (
            <tr key={song.id}>
              <td><SongTitle song={song} songHref={songHref} /></td>
              {byArtist && <><td>{song.artist}</td><td>{song.album ?? '—'}</td></>}
              {guitar && <td>{song.tuning ?? '—'}</td>}
              {byKey && <td>{song.key ?? '—'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && <p className="empty-note">no songs match these filters</p>}
    </div>
  )
}

export default SongTable
