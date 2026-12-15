import type { Song } from '../song'
import { filesOf, foldersOf } from './files'

// The piano sheets table (#tabs/piano), separate from the others: a song can be in all of them.
// A song's sheets are the files in ./<artist>/<song>/, see files.ts.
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

// Pieces that are not identified need no entry above: each folder in other/ with a file in it is
// listed by itself, under the name of its (first) file.
const other: Song[] = foldersOf('other').map((id) => ({ id, title: filesOf(id)[0].name.replace(/\.[^.]+$/, ''), artist: 'Other' }))

export const pianoSongs: Song[] = [...songs, ...other].map((song) => ({ ...song, files: filesOf(song.id) }))
