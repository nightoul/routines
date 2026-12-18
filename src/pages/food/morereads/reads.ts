// Each read (an article about some food topic) is one markdown file here, food/morereads/<id>.md,
// shown at #food/reads/<id>. Its first "# " line is its title, so priprava-masa.md starting
// with "# příprava masa" is listed as "příprava masa". The topics have no order or system, so
// the reads are listed alphabetically.
// A read with more words than LONG_READ_WORDS is long: it is marked in the list and shown in
// parts, with arrows between them, so that the page never has to scroll. The parts are whole
// paragraphs, packed together up to PART_WORDS words each. A line with just --- in the text
// decides the parts by hand instead.
export const LONG_READ_WORDS = 350
const PART_WORDS = 200

const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length

function splitIntoParts(text: string): string[] {
  if (/^---$/m.test(text)) return text.split(/^---$/m).map((part) => part.trim())
  const parts: string[] = []
  let words = 0
  for (const paragraph of text.trim().split(/\n\s*\n/)) {
    const count = countWords(paragraph)
    if (parts.length && words + count <= PART_WORDS) {
      parts[parts.length - 1] += `\n\n${paragraph}`
      words += count
    } else {
      parts.push(paragraph)
      words = count
    }
  }
  return parts
}

export type Read = { id: string, title: string, text: string, long: boolean, parts: string[] }

const texts = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default', eager: true })

export const reads: Read[] = Object.entries(texts)
  .map(([path, source]) => {
    const id = path.replace(/^\.\/(.+)\.md$/, '$1')
    const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
    const read = heading
      ? { id, title: heading[1].trim(), text: heading[2] }
      : { id, title: id.replaceAll('-', ' '), text: source }
    const long = countWords(read.text) > LONG_READ_WORDS
    return { ...read, long, parts: long ? splitIntoParts(read.text) : [read.text] }
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'cs'))

export const readHref = (read: Read) => `#food/reads/${read.id}`

export const findRead = (hash: string) => reads.find((read) => readHref(read) === hash)
