import type { Song } from '../song'
import { filesOf } from './files'

// The piano sheets table (#tabs/piano), separate from the others: a song can be in all of them.
// A song's sheets are the files in ./<artist>/<song>/, see files.ts.
const songs: Song[] = [
  { id: 'amanda-palmer/on-an-unknown-beach', title: 'On an Unknown Beach', artist: 'Amanda Palmer', album: 'Amanda Palmer Goes Down Under' },
  { id: 'jon-hopkins/abandon-window', title: 'Abandon Window', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'jon-hopkins/autumn-hill', title: 'Autumn Hill', artist: 'Jon Hopkins', album: 'Insides' },
  { id: 'r-e-m/nightswimming', title: 'Nightswimming', artist: 'R.E.M.', album: 'Automatic for the People' },
  { id: 'radiohead/sit-down-stand-up', title: 'Sit Down Stand Up', artist: 'Radiohead', album: 'Hail to the Thief' },
  { id: 'thom-yorke/cymbal-rush', title: 'Cymbal Rush', artist: 'Thom Yorke', album: 'The Eraser' },
  { id: 'thom-yorke/ingenue', title: 'Ingenue', artist: 'Thom Yorke', album: 'Amok' },
]

export const pianoSongs: Song[] = songs.map((song) => ({ ...song, files: filesOf(song.id) }))
