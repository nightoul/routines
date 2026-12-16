import type { Song } from '../tabs/song'
import { filesOf, foldersIn } from './files'

// The sheets page (#sheets). Its first section lists songs by artist: an entry here, and its files
// in artists/<artist>/<song>/, see files.ts.
const songs: Song[] = [
  { id: 'amanda-palmer/on-an-unknown-beach', title: 'On an Unknown Beach', artist: 'Amanda Palmer', album: 'Amanda Palmer Goes Down Under' },
  { id: 'decoder-ring/sommersault', title: 'Sommersault', artist: 'Decoder Ring', album: 'Somersault' },
  { id: 'grouper/clearing', title: 'Clearing', artist: 'Grouper', album: 'Ruins' },
  { id: 'grouper/holding', title: 'Holding', artist: 'Grouper', album: 'Ruins' },
  { id: 'jon-hopkins/abandon-window', title: 'Abandon Window', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'jon-hopkins/autumn-hill', title: 'Autumn Hill', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'r-e-m/nightswimming', title: 'Nightswimming', artist: 'R.E.M.', album: 'Automatic for the People' },
  { id: 'r-e-m/perfect-circle', title: 'Perfect Circle', artist: 'R.E.M.', album: 'Murmur' },
  { id: 'radiohead/all-i-need', title: 'All I Need', artist: 'Radiohead', album: 'In Rainbows' },
  { id: 'radiohead/codex', title: 'Codex', artist: 'Radiohead', album: 'The King of Limbs' },
  { id: 'radiohead/daydreaming', title: 'Daydreaming', artist: 'Radiohead', album: 'A Moon Shaped Pool' },
  { id: 'radiohead/everything-in-its-right-place', title: 'Everything In Its Right Place', artist: 'Radiohead', album: 'Kid A' },
  { id: 'radiohead/how-i-made-my-millions', title: 'How I Made My Millions', artist: 'Radiohead', album: 'No Surprises' },
  { id: 'radiohead/i-want-none-of-this', title: 'I Want None of This', artist: 'Radiohead', album: 'Help: A Day in the Life' },
  { id: 'radiohead/pyramid-song', title: 'Pyramid Song', artist: 'Radiohead', album: 'Amnesiac' },
  { id: 'radiohead/sit-down-stand-up', title: 'Sit Down Stand Up', artist: 'Radiohead', album: 'Hail to the Thief' },
  { id: 'radiohead/true-love-waits', title: 'True Love Waits', artist: 'Radiohead', album: 'A Moon Shaped Pool' },
  { id: 'thom-yorke/cymbal-rush', title: 'Cymbal Rush', artist: 'Thom Yorke', album: 'The Eraser' },
  { id: 'thom-yorke/eraser', title: 'Eraser', artist: 'Thom Yorke', album: 'The Eraser' },
  { id: 'thom-yorke/ingenue', title: 'Ingenue', artist: 'Thom Yorke', album: 'Amok' },
]

// Keys of the pieces that have no entry above, by folder: 'classical/<piece>': 'D minor'
const keys: Record<string, string> = {}

// The other sections need no entries: each folder in them with a file in it is listed by itself,
// under the name of its (first) file.
const fromFolders = (section: string): Song[] => foldersIn(section).map((id) => {
  const files = filesOf(id)
  return { id, title: files[0].name.replace(/\.[^.]+$/, ''), artist: '', key: keys[id], files }
})

export type Section = { id: string, songs: Song[], byArtist?: boolean, byKey?: boolean }

export const sections: Section[] = [
  { id: 'artists', songs: songs.map((song) => ({ ...song, files: filesOf(`artists/${song.id}`) })), byArtist: true, byKey: true },
  { id: 'classical', songs: fromFolders('classical'), byKey: true },
  { id: 'lidovky', songs: fromFolders('lidovky'), byKey: true },
  { id: 'etudy', songs: fromFolders('etudy') },
  { id: 'other', songs: fromFolders('other') },
]

// #sheets shows the first section, as does anything unknown
export const sectionHref = (section: Section) => section === sections[0] ? '#sheets' : `#sheets/${section.id}`
export const findSection = (hash: string) => sections.find((section) => sectionHref(section) === hash) ?? sections[0]
