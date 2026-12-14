import { acGuitarSongs } from './acgtr/songs'
import { elGuitarSongs } from './elgtr/songs'
import { pianoSongs } from './piano/songs'
import type { Song } from './song'

// The tables of the tabs & sheets page. Each has its own songs, its own folder here and the
// address #tabs/<id>; a drums table would be one more entry and folder.
export type Collection = {
  id: string
  name: string
  songs: Song[]
  guitar: boolean // shows tuning and capo
  filesOnly?: boolean // songs have files to download instead of a page
}

export const collections: Collection[] = [
  { id: 'acgtr', name: 'ac gtr tabs', songs: acGuitarSongs, guitar: true },
  { id: 'elgtr', name: 'el gtr tabs', songs: elGuitarSongs, guitar: true },
  { id: 'piano', name: 'piano sheets', songs: pianoSongs, guitar: false, filesOnly: true },
]

export const collectionHref = (collection: Collection) => `#tabs/${collection.id}`
export const songHref = (collection: Collection, song: Song) => `${collectionHref(collection)}/${song.id}`

// What a #tabs… address shows: a collection's table, or one of its songs. Plain #tabs and
// anything unknown show the first table. Older song links without a table
// (#tabs/bon-iver/perth) still open the acoustic guitar song.
export function findTabsRoute(hash: string) {
  const older = hash.replace(/^#tabs\//, '#tabs/acgtr/')
  for (const collection of collections.filter((entry) => !entry.filesOnly)) {
    const song = collection.songs.find((entry) => [hash, older].includes(songHref(collection, entry)))
    if (song) return { collection, song }
  }
  const collection = collections.find((entry) => collectionHref(entry) === hash) ?? collections[0]
  return { collection, song: undefined }
}
