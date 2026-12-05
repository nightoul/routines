import Page from '../../components/Page'
import { collectionHref, type Collection } from './collections'
import type { Song } from './song'

// Guitar songs: "D G D G A D · capo 5 · ♩ = 100", where a song without a capo says "no capo".
// Others: just "♩ = 100", if known.
function songDetails({ tuning, capo, bpm }: Song, guitar: boolean) {
  return [
    guitar && tuning,
    guitar && (capo ? `capo ${capo}` : 'no capo'),
    bpm && `♩ = ${bpm}`,
  ].filter(Boolean).join(' · ')
}

function TabPage({ collection, song }: { collection: Collection, song: Song }) {
  return (
    <Page className="tab-page" mainClassName="tab-content" footer={`tabs & sheets / ${song.artist} / ${song.title}`}>
      <a className="recipe-back" href={collectionHref(collection)}>{collection.name}</a>
      <p className="tab-artist">{song.artist}</p>
      <div className="tab-heading">
        {/* title on the left, tuning and capo in the middle, key on the right */}
        <h2 className="tab-title">{song.title}</h2>
        <p className="tab-details">{songDetails(song, collection.guitar)}</p>
        <p className="tab-key">key of {song.key ?? '?'}</p>
      </div>
      {song.page && <song.page />}
    </Page>
  )
}

export default TabPage
