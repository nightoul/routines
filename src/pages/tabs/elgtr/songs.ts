import type { Song } from '../song'

// The electric guitar table (#tabs/elgtr), separate from the others: a song can be in all of them.
// Each song's tab lives in ./<artist>/.
export const elGuitarSongs: Song[] = [
  { id: 'arcade-fire/pink-elephant', title: 'Pink Elephant', artist: 'Arcade Fire', album: 'WE' },
  { id: 'radiohead/coke-babies', title: 'Coke Babies', artist: 'Radiohead', album: 'Pablo Honey' },
  { id: 'radiohead/the-tourist', title: 'The Tourist', artist: 'Radiohead', album: 'OK Computer' },
  { id: 'the-national/bloodbuzz-ohio', title: 'Bloodbuzz Ohio', artist: 'The National', album: 'High Violet' },
]
