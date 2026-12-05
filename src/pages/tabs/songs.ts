// All song data. A song's page is at #tabs/<id>; its tab or chords, if any, live in
// src/pages/tabs/<id's artist>/ and are listed in songPages.ts.
// Leave out any field that isn't known yet; it shows as "—" in the table.
export type Song = {
  id: string
  title: string
  artist: string
  album?: string
  tuning?: string
  key?: string
  capo?: number
  bpm?: number
}

export const songs: Song[] = [
  { id: 'ben-howard/promise', title: 'Promise', artist: 'Ben Howard', album: 'Every Kingdom' },
  { id: 'bon-iver/perth', title: 'Perth', artist: 'Bon Iver', album: 'Bon Iver, Bon Iver', tuning: 'E B D# F# B E', capo: 4 },
  { id: 'iron-and-wine/pagan-angel', title: 'Pagan Angel and a Borrowed Car', artist: 'Iron & Wine', album: "The Shepherd's Dog" },
  { id: 'jackson-c-frank/here-come-the-blues', title: 'Here Come the Blues', artist: 'Jackson C Frank', album: 'Jackson C. Frank' },
  { id: 'sufjan-stevens/all-of-me-wants-all-of-you', title: 'All of Me Wants All of You', artist: 'Sufjan Stevens', album: 'Carrie & Lowell' },
  { id: 'sufjan-stevens/mistress-witch', title: 'The Mistress Witch from McClure (Or, The Mind That Knows Itself)', artist: 'Sufjan Stevens', album: 'The Avalanche', capo: 6 },
  { id: 'sun-kil-moon/fragile', title: 'Fragile', artist: 'Sun Kil Moon', tuning: 'E C D G C E' },
  { id: 'sun-kil-moon/glen-tipton', title: 'Glen Tipton', artist: 'Sun Kil Moon', album: 'Ghosts of the Great Highway' },
  { id: 'the-notwist/sleep', title: 'Sleep', artist: 'The Notwist', album: 'The Devil, You + Me', tuning: 'D G D G A D', key: 'Bb major', capo: 5 },
]
