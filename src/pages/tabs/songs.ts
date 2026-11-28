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

// Every song page lives in src/pages/tabs/<artist>/<Song>Page.tsx.
// Listing it here puts it on the tabs index and gives it its #tabs/<artist>/<song> route.
export type Song = {
  title: string
  artist: string
  href: string
  page: ComponentType
  key?: string
  capo?: number
}

export const songs: Song[] = [
  { title: 'Promise', artist: 'Ben Howard', href: '#tabs/ben-howard/promise', page: PromisePage },
  { title: 'Beth/Rest', artist: 'Bon Iver', href: '#tabs/bon-iver/beth-rest', page: BethRestPage },
  { title: 'Perth', artist: 'Bon Iver', href: '#tabs/bon-iver/perth', page: PerthPage },
  { title: 'Masaaki Kishibe – Hana', artist: 'Instrumental', href: '#tabs/instrumental/hana', page: HanaPage },
  { title: 'Pagan Angel and a Borrowed Car', artist: 'Iron & Wine', href: '#tabs/iron-and-wine/pagan-angel', page: PaganAngelPage },
  { title: 'Blues Run the Game', artist: 'Jackson C Frank', href: '#tabs/jackson-c-frank/blues-run-the-game', page: BluesRunTheGamePage },
  { title: 'Here Come the Blues', artist: 'Jackson C Frank', href: '#tabs/jackson-c-frank/here-come-the-blues', page: HereComeTheBluesPage, capo: 4 },
  { title: 'Kimbie', artist: 'Jackson C Frank', href: '#tabs/jackson-c-frank/kimbie', page: KimbiePage },
  { title: 'All of Me Wants All of You', artist: 'Sufjan Stevens', href: '#tabs/sufjan-stevens/all-of-me-wants-all-of-you', page: AllOfMeWantsAllOfYouPage },
  { title: 'Mistress Witch', artist: 'Sufjan Stevens', href: '#tabs/sufjan-stevens/mistress-witch', page: MistressWitchPage },
  { title: 'No Shade in the Shadow of the Cross', artist: 'Sufjan Stevens', href: '#tabs/sufjan-stevens/no-shade', page: NoShadePage },
  { title: 'Should Have Known Better', artist: 'Sufjan Stevens', href: '#tabs/sufjan-stevens/should-have-known-better', page: ShouldHaveKnownBetterPage },
  { title: 'Fragile', artist: 'Sun Kil Moon', href: '#tabs/sun-kil-moon/fragile', page: FragilePage },
  { title: 'Glen Tipton', artist: 'Sun Kil Moon', href: '#tabs/sun-kil-moon/glen-tipton', page: GlenTiptonPage },
  { title: 'Sleep', artist: 'The Notwist', href: '#tabs/the-notwist/sleep', page: SleepPage },
]
