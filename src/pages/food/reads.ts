// Articles about food topics: nutrients, legumes, grains, meat, dairy and more reads. Each one is a markdown file
// in its section's folder, food/<folder>/<id>.md, shown at #food/<section>/<id>, where the section
// is the folder's name except for morereads, which is #food/reads. Its first "# " line is its
// title, so priprava-masa.md starting with "# příprava masa" is listed as "příprava masa". The
// reads are listed by file name: where the order matters the names have numbers (01-ziviny.md),
// the more reads have no order or system, so they end up alphabetical.
// A line with just --- in a read splits it into parts, shown one at a time with arrows between
// them, so that the page never has to scroll. A read without one is a single part.
const PART_BREAK = /^---$/m

export type ReadSection = { id: 'nutrients' | 'legumes' | 'grains' | 'meat' | 'dairy' | 'reads', label: string, reads: Read[] }
export type Read = { id: string, title: string, text: string, parts: string[], section: ReadSection['id'] }

const texts = import.meta.glob<string>('./{nutrients,legumes,grains,meat,dairy,morereads}/*.md', { query: '?raw', import: 'default', eager: true })

function load(folder: string, section: ReadSection['id']): Read[] {
  return Object.entries(texts)
    .filter(([path]) => path.startsWith(`./${folder}/`))
    .map(([path, source]) => {
      const id = path.replace(/^.*\/(.+)\.md$/, '$1')
      const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
      const title = heading ? heading[1].trim() : id.replaceAll('-', ' ')
      const text = heading ? heading[2] : source
      return { id, title, text, parts: text.split(PART_BREAK).map((part) => part.trim()), section }
    })
    .sort((a, b) => a.id.localeCompare(b.id, 'cs'))
}

export const readSections: ReadSection[] = [
  { id: 'nutrients', label: 'nutrients', reads: load('nutrients', 'nutrients') },
  { id: 'legumes', label: 'legumes', reads: load('legumes', 'legumes') },
  { id: 'grains', label: 'grains', reads: load('grains', 'grains') },
  { id: 'meat', label: 'meat', reads: load('meat', 'meat') },
  { id: 'dairy', label: 'dairy', reads: load('dairy', 'dairy') },
  { id: 'reads', label: 'more reads', reads: load('morereads', 'reads') },
]

export const readSectionHref = (section: ReadSection | Read['section']) => `#food/${typeof section === 'string' ? section : section.id}`

export const readHref = (read: Read) => `${readSectionHref(read.section)}/${read.id}`

export const findRead = (hash: string) => readSections.flatMap((section) => section.reads).find((read) => readHref(read) === hash)
