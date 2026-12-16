import type { SongFile } from '../tabs/song'

// Sheets have no pages, only files: everything in a piece's folder belongs to it. That folder is
// artists/<artist>/<song>/ or, in the other sections, <section>/<piece>/.
// no-inline keeps small files out of the script, as files of their own.
const urls = import.meta.glob<string>(['./artists/*/*/*', './{classical,etudy,lidovky,other}/*/*'], { query: '?url&no-inline', import: 'default', eager: true })

// the sheet first, then its text, then anything else
const rank = (name: string) => name.endsWith('.pdf') ? 0 : name.endsWith('.txt') ? 1 : 2

export function filesOf(id: string): SongFile[] {
  const prefix = `./${id}/`
  return Object.keys(urls)
    .filter((path) => path.startsWith(prefix))
    .map((path) => ({ name: path.slice(prefix.length), url: urls[path] }))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
}

// the ids of a section's folders that have at least one file
export function foldersIn(section: string): string[] {
  const folders = Object.keys(urls)
    .filter((path) => path.startsWith(`./${section}/`))
    .map((path) => path.slice(2, path.lastIndexOf('/')))
  return [...new Set(folders)]
}
