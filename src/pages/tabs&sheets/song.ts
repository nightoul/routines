import type { ComponentType } from 'react'

// One entry in a tabs & sheets table. Leave out any field that isn't known yet; it shows as "—"
// in the table. Tuning and capo only apply to guitar collections.
export type Song = {
  id: string // "<artist>/<song>", the end of the song page's address
  title: string
  artist: string
  album?: string
  tuning?: string
  key?: string
  capo?: number
  bpm?: number
  page?: ComponentType // the tab or chords; without one the page shows just the details
  files?: SongFile[] // in collections without pages, what can be downloaded
}

export type SongFile = { name: string, url: string }
