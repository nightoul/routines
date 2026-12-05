import type { ComponentType } from 'react'
import PromisePage from './ben-howard/PromisePage'
import PerthPage from './bon-iver/PerthPage'
import PaganAngelPage from './iron-and-wine/PaganAngelPage'
import HereComeTheBluesPage from './jackson-c-frank/HereComeTheBluesPage'
import AllOfMeWantsAllOfYouPage from './sufjan-stevens/AllOfMeWantsAllOfYouPage'
import MistressWitchPage from './sufjan-stevens/MistressWitchPage'
import FragilePage from './sun-kil-moon/FragilePage'
import SleepPage from './the-notwist/SleepPage'

// Pages with a tab or chords, by song id. A song in songs.ts without an entry here
// gets a page with just its title and details.
export const songPages: { id: string, page: ComponentType }[] = [
  { id: 'ben-howard/promise', page: PromisePage },
  { id: 'bon-iver/perth', page: PerthPage },
  { id: 'iron-and-wine/pagan-angel', page: PaganAngelPage },
  { id: 'jackson-c-frank/here-come-the-blues', page: HereComeTheBluesPage },
  { id: 'sufjan-stevens/all-of-me-wants-all-of-you', page: AllOfMeWantsAllOfYouPage },
  { id: 'sufjan-stevens/mistress-witch', page: MistressWitchPage },
  { id: 'sun-kil-moon/fragile', page: FragilePage },
  { id: 'the-notwist/sleep', page: SleepPage },
]
