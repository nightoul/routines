// The chapters of the herbs & spices series, one markdown file each: chapters/<number>.md.
// The number sets the order and the address; the first "# " line is the title shown in the strip.
export type Chapter = { number: number, title: string, text: string }

const texts = import.meta.glob<string>('./chapters/*.md', { query: '?raw', import: 'default', eager: true })

export const chapters: Chapter[] = Object.entries(texts)
  .map(([path, source]) => {
    const number = Number(path.match(/(\d+)\.md$/)?.[1])
    const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
    return { number, title: heading?.[1].trim() ?? '', text: (heading ? heading[2] : source).trim() }
  })
  .sort((a, b) => a.number - b.number)

export const chapterHref = (chapter: Chapter) => `#food/herbs/kapitola-${chapter.number}`

export const findChapter = (hash: string) => chapters.find((chapter) => chapterHref(chapter) === hash)
