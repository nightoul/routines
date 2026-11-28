import type { ComponentType } from 'react'
import PromisePage from './ben-howard/PromisePage'
import BethRestPage from './bon-iver/BethRestPage'
import PerthPage from './bon-iver/PerthPage'
import HanaPage from './instrumental/HanaPage'
import PaganAngelPage from './iron-and-wine/PaganAngelPage'
import BluesRunTheGamePage from './jackson-c-frank/BluesRunTheGamePage'
import HereComeTheBluesPage from './jackson-c-frank/HereComeTheBluesPage'
import KimbiePage from './jackson-c-frank/KimbiePage'
import AllOfMeWantsAllOfYouPage from './sufjan-stevens/AllOfMeWantsAllOfYouPage'
import MistressWitchPage from './sufjan-stevens/MistressWitchPage'
import NoShadePage from './sufjan-stevens/NoShadePage'
import ShouldHaveKnownBetterPage from './sufjan-stevens/ShouldHaveKnownBetterPage'
import FragilePage from './sun-kil-moon/FragilePage'
import GlenTiptonPage from './sun-kil-moon/GlenTiptonPage'
import SleepPage from './the-notwist/SleepPage'

// Which page component shows each song in songs.ts, by song id.
export const songPages: { id: string, page: ComponentType }[] = [
  { id: 'ben-howard/promise', page: PromisePage },
  { id: 'bon-iver/beth-rest', page: BethRestPage },
  { id: 'bon-iver/perth', page: PerthPage },
  { id: 'instrumental/hana', page: HanaPage },
  { id: 'iron-and-wine/pagan-angel', page: PaganAngelPage },
  { id: 'jackson-c-frank/blues-run-the-game', page: BluesRunTheGamePage },
  { id: 'jackson-c-frank/here-come-the-blues', page: HereComeTheBluesPage },
  { id: 'jackson-c-frank/kimbie', page: KimbiePage },
  { id: 'sufjan-stevens/all-of-me-wants-all-of-you', page: AllOfMeWantsAllOfYouPage },
  { id: 'sufjan-stevens/mistress-witch', page: MistressWitchPage },
  { id: 'sufjan-stevens/no-shade', page: NoShadePage },
  { id: 'sufjan-stevens/should-have-known-better', page: ShouldHaveKnownBetterPage },
  { id: 'sun-kil-moon/fragile', page: FragilePage },
  { id: 'sun-kil-moon/glen-tipton', page: GlenTiptonPage },
  { id: 'the-notwist/sleep', page: SleepPage },
]
