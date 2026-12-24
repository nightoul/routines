import PromisePage from './ben-howard/PromisePage'
import PerthPage from './bon-iver/PerthPage'
import PaganAngelPage from './iron-and-wine/PaganAngelPage'
import HereComeTheBluesPage from './jackson-c-frank/HereComeTheBluesPage'
import AllOfMeWantsAllOfYouPage from './sufjan-stevens/AllOfMeWantsAllOfYouPage'
import MistressWitchPage from './sufjan-stevens/MistressWitchPage'
import FragilePage from './sun-kil-moon/FragilePage'
import SleepPage from './the-notwist/SleepPage'
import type { Song } from '../song'

// The acoustic guitar table (#tabs/acgtr). Each song's tab or chords live in ./<artist>/.
export const acGuitarSongs: Song[] = [
  { id: 'ben-howard/promise', title: 'Promise', artist: 'Ben Howard', album: 'Every Kingdom', tuning: 'C F C G F C', capo: 2, page: PromisePage },
  { id: 'bon-iver/perth', title: 'Perth', artist: 'Bon Iver', album: 'Bon Iver, Bon Iver', tuning: 'E B D# F# B E', capo: 4, page: PerthPage },
  { id: 'iron-and-wine/pagan-angel', title: 'Pagan Angel and a Borrowed Car', artist: 'Iron & Wine', album: "The Shepherd's Dog", tuning: 'D A D G C E', capo: 4, page: PaganAngelPage },
  { id: 'jackson-c-frank/here-come-the-blues', title: 'Here Come the Blues', artist: 'Jackson C Frank', album: 'Jackson C. Frank', tuning: 'standard', page: HereComeTheBluesPage },
  { id: 'sufjan-stevens/all-of-me-wants-all-of-you', title: 'All of Me Wants All of You', artist: 'Sufjan Stevens', album: 'Carrie & Lowell', page: AllOfMeWantsAllOfYouPage },
  { id: 'sufjan-stevens/mistress-witch', title: 'The Mistress Witch', artist: 'Sufjan Stevens', album: 'The Avalanche', tuning: 'standard', capo: 6, page: MistressWitchPage },
  { id: 'sun-kil-moon/fragile', title: 'Fragile', artist: 'Sun Kil Moon', album: 'Jesu / Sun Kil Moon', tuning: 'E C D G C E', page: FragilePage },
  { id: 'sun-kil-moon/glenn-tipton', title: 'Glenn Tipton', artist: 'Sun Kil Moon', album: 'Ghosts of the Great Highway', tuning: 'D A D G A D', capo: 3 },
  { id: 'the-notwist/sleep', title: 'Sleep', artist: 'The Notwist', album: 'The Devil, You + Me', tuning: 'D G D G A D', key: 'Bb major', capo: 5, page: SleepPage },
]
