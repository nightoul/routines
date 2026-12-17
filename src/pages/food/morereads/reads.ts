// Each read (an article about some food topic) is one markdown file here, food/morereads/<id>.md,
// shown at #food/reads/<id>. Its first "# " line is its title, so priprava-masa.md starting
// with "# příprava masa" is listed as "příprava masa". The topics have no order or system, so
// the reads are listed alphabetically.
export type Read = { id: string, title: string, text: string }

const texts = import.meta.glob<string>('./*.md', { query: '?raw', import: 'default', eager: true })

export const reads: Read[] = Object.entries(texts)
  .map(([path, source]) => {
    const id = path.replace(/^\.\/(.+)\.md$/, '$1')
    const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
    return heading
      ? { id, title: heading[1].trim(), text: heading[2] }
      : { id, title: id.replaceAll('-', ' '), text: source }
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'cs'))

export const readHref = (read: Read) => `#food/reads/${read.id}`

export const findRead = (hash: string) => reads.find((read) => readHref(read) === hash)
