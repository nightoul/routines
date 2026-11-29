// All song data. A song's page is at #tabs/<id> and lives in src/pages/tabs/<id's artist>/.
// Leave out any field that isn't known yet; it shows as "—" in the table.
export type Song = {
  id: string
  title: string
  artist: string
  tuning?: string
  key?: string
  capo?: number
  bpm?: number
}

export const songs: Song[] = [
  { id: 'ben-howard/promise', title: 'Promise', artist: 'Ben Howard', tuning: 'C F C G F C', capo: 2, bpm: 110 },
  { id: 'bon-iver/beth-rest', title: 'Beth/Rest', artist: 'Bon Iver' },
  { id: 'bon-iver/perth', title: 'Perth', artist: 'Bon Iver' },
  { id: 'instrumental/hana', title: 'Masaaki Kishibe – Hana', artist: 'Instrumental', tuning: 'open D', capo: 2, bpm: 80 },
  { id: 'iron-and-wine/pagan-angel', title: 'Pagan Angel and a Borrowed Car', artist: 'Iron & Wine', tuning: 'DADGAD', capo: 4, bpm: 150 },
  { id: 'jackson-c-frank/blues-run-the-game', title: 'Blues Run the Game', artist: 'Jackson C Frank', tuning: 'standard', capo: 6, bpm: 144 },
  { id: 'jackson-c-frank/here-come-the-blues', title: 'Here Come the Blues', artist: 'Jackson C Frank', tuning: 'standard', capo: 4, bpm: 100 },
  { id: 'jackson-c-frank/kimbie', title: 'Kimbie', artist: 'Jackson C Frank' },
  { id: 'sufjan-stevens/all-of-me-wants-all-of-you', title: 'All of Me Wants All of You', artist: 'Sufjan Stevens' },
  { id: 'sufjan-stevens/mistress-witch', title: 'Mistress Witch', artist: 'Sufjan Stevens' },
  { id: 'sufjan-stevens/no-shade', title: 'No Shade in the Shadow of the Cross', artist: 'Sufjan Stevens' },
  { id: 'sufjan-stevens/should-have-known-better', title: 'Should Have Known Better', artist: 'Sufjan Stevens', tuning: 'Nashville', capo: 7, bpm: 90 },
  { id: 'sun-kil-moon/fragile', title: 'Fragile', artist: 'Sun Kil Moon', tuning: 'standard', capo: 0, bpm: 120 },
  { id: 'sun-kil-moon/glen-tipton', title: 'Glen Tipton', artist: 'Sun Kil Moon', tuning: 'drop D', capo: 3, bpm: 155 },
  { id: 'the-notwist/sleep', title: 'Sleep', artist: 'The Notwist', tuning: 'DGDGAD', key: 'Bb major', capo: 5 },
]
