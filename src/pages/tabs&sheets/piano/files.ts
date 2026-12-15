import type { SongFile } from '../song'

// The piano sheets have no pages, only files: everything in <artist>/<song>/ belongs to the song
// with that id. no-inline keeps small files out of the script, as files of their own.
const urls = import.meta.glob<string>('./*/*/*', { query: '?url&no-inline', import: 'default', eager: true })

// the sheet first, then its text, then anything else
const rank = (name: string) => name.endsWith('.pdf') ? 0 : name.endsWith('.txt') ? 1 : 2

export function filesOf(id: string): SongFile[] {
  const prefix = `./${id}/`
  return Object.keys(urls)
    .filter((path) => path.startsWith(prefix))
    .map((path) => ({ name: path.slice(prefix.length), url: urls[path] }))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
}

// the ids of an artist's folders that have at least one file
export function foldersOf(artist: string): string[] {
  const folders = Object.keys(urls)
    .filter((path) => path.startsWith(`./${artist}/`))
    .map((path) => path.slice(2, path.lastIndexOf('/')))
  return [...new Set(folders)]
}
