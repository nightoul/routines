// Articles about food topics, the readings. Each one is a markdown file
// in its section's folder, food/<section>/<id>.md, shown at #food/<section>/<id>. Its first "# "
// line is its title, so priprava-masa.md starting with "# příprava masa" is listed as "příprava masa".
// The reads are listed by file name: where the order matters the names have numbers (01-ziviny.md).
// A section can be split into groups with a miniheader each in the sidebar: its folders inside the
// section's folder, food/readings/01-nutrients/, where the number gives the order and the rest the
// miniheader ("nutrients"). A section without such folders is a single group with no miniheader.
// A line with just --- in a read splits it into parts, shown one at a time with arrows between
// them, so that the page never has to scroll. A read without one is a single part.
const PART_BREAK = /^---$/m

export type ReadSection = { id: 'readings', label: string, groups: ReadGroup[], reads: Read[] }
export type ReadGroup = { label?: string, reads: Read[] }
export type Read = { id: string, title: string, text: string, parts: string[], section: ReadSection['id'] }

const texts = import.meta.glob<string>('./readings/**/*.md', { query: '?raw', import: 'default', eager: true })

function toRead(path: string, source: string, section: ReadSection['id']): Read {
  const id = path.replace(/^.*\/(.+)\.md$/, '$1')
  const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
  const title = heading ? heading[1].trim() : id.replaceAll('-', ' ')
  const text = heading ? heading[2] : source
  return { id, title, text, parts: text.split(PART_BREAK).map((part) => part.trim()), section }
}

function load(section: ReadSection['id'], label: string): ReadSection {
  const byFolder = new Map<string, Read[]>()
  for (const [path, source] of Object.entries(texts)) {
    const [, folder, group = ''] = path.match(/^\.\/([^/]+)\/(?:([^/]+)\/)?[^/]+\.md$/) ?? []
    if (folder !== section) continue
    byFolder.set(group, [...(byFolder.get(group) ?? []), toRead(path, source, section)])
  }
  const groups = [...byFolder.entries()]
    .sort(([a], [b]) => a.localeCompare(b, 'cs'))
    .map(([folder, reads]) => ({
      label: folder ? folder.replace(/^\d+-/, '').replaceAll('-', ' ') : undefined,
      reads: reads.sort((a, b) => a.id.localeCompare(b.id, 'cs')),
    }))
  return { id: section, label, groups, reads: groups.flatMap((group) => group.reads) }
}

export const readSections: ReadSection[] = [
  load('readings', 'readings'),
]

export const readSectionHref = (section: ReadSection | Read['section']) => `#food/${typeof section === 'string' ? section : section.id}`

export const readHref = (read: Read) => `${readSectionHref(read.section)}/${read.id}`

export const findRead = (hash: string) => readSections.flatMap((section) => section.reads).find((read) => readHref(read) === hash)
