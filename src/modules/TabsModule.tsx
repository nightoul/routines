import Page from '../components/Page'
import SongTable from '../components/SongTable'
import { collectionHref, collections, songHref, type Collection } from './tabs/collections'

function TabsModule({ collection }: { collection: Collection }) {
  return (
    <Page className="table-page tabs-page" mainClassName="table-content" footer={`tabs / ${collection.name.replace(' tabs', '')}`}>
      <nav className="page-switch" aria-label="Tables">
        {collections.map((entry) => (
          <a key={entry.id} href={collectionHref(entry)} aria-current={entry === collection ? 'page' : undefined}>{entry.name}</a>
        ))}
      </nav>
      <SongTable key={collection.id} id={`tabs-${collection.id}`} songs={collection.songs} songHref={(song) => songHref(collection, song)} byArtist guitar />
    </Page>
  )
}

export default TabsModule
