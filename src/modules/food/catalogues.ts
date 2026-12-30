// The catalogues of the food page: fruit, vegetables, legumes, grains, meat & fish, dairy, nuts & seeds,
// herbs & spices.
// Each has its folder here (food/<folder>/, see the list below), holding
//   chapters/<number>.md   the chapters: the number sets the order and the address, the first
//                          "# " line is the title shown in the strip
//   <item>/                one folder for each item, with
//     info.md              the text; its first "# " line is the item's full name and decides its
//                          letter, and the line under it holds the English, Latin, Russian and
//                          Portuguese names; a "**cena:** ..." line is shown as a price tag in the
//                          top right corner, a "**výživové hodnoty (na 100 g):** 422 kcal, ..." line as a
//                          small symbol after the names (its table opens on hover), and a
//                          "**hmotnost:** ..." line is not shown at all; none of them is in the text
//     images/              its pictures, shown in file name order
//     credits.json         not shown; records where borrowed pictures came from, and their licenses
// Addresses: #food/<id> (the first item), #food/<id>/<item>, #food/<id>/kapitola-<number>, where
// the id is the folder's name unless the list below says otherwise.
export type Item = { id: string, name: string, letter: string, text: string, pictures: string[] }
export type Chapter = { number: number, title: string, text: string }
export type Catalogue = { id: string, label: string, items: Item[], chapters: Chapter[] }

// every folder here with this structure; the catalogues below pick out their own
const texts = import.meta.glob<string>('./*/*/info.md', { query: '?raw', import: 'default', eager: true })
const images = import.meta.glob<string>('./*/*/images/*.{jpg,jpeg,png,webp}', { query: '?url', import: 'default', eager: true })
const chapterTexts = import.meta.glob<string>('./*/chapters/*.md', { query: '?raw', import: 'default', eager: true })

// The Czech alphabet, where "ch" is a letter of its own, without the long vowels and without
// the letters no name here starts with (ě, ň, q, ť)
export const alphabet = 'a b c č d ď e f g h ch i j k l m n o p r ř s š t u v w x y z ž'.split(' ')

// a name starting with a long vowel is listed under the short one: úhorník under u
const short: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ů: 'u', ý: 'y' }

function letterOf(name: string) {
  const lower = name.toLowerCase()
  return lower.startsWith('ch') ? 'ch' : short[lower[0]] ?? lower[0]
}

function picturesOf(folder: string, item: string): string[] {
  return Object.keys(images)
    .filter((path) => path.startsWith(`./${folder}/${item}/images/`))
    .sort()
    .map((path) => images[path])
}

function itemsOf(folder: string): Item[] {
  return Object.entries(texts)
    .filter(([path]) => path.startsWith(`./${folder}/`))
    .map(([path, text]) => {
      const id = path.split('/')[2]
      const name = text.match(/^#[ \t]+(.+)/)?.[1].trim() ?? id
      return { id, name, letter: letterOf(name), text, pictures: picturesOf(folder, id) }
    })
    .sort((a, b) => a.name.localeCompare(b.name, 'cs'))
}

function chaptersOf(folder: string): Chapter[] {
  return Object.entries(chapterTexts)
    .filter(([path]) => path.startsWith(`./${folder}/`))
    .map(([path, source]) => {
      const number = Number(path.match(/(\d+)\.md$/)?.[1])
      const heading = source.match(/^#[ \t]+(.+)\n?([\s\S]*)$/)
      return { number, title: heading?.[1].trim() ?? '', text: (heading ? heading[2] : source).trim() }
    })
    .sort((a, b) => a.number - b.number)
}

// [id, label, folder], in the order of the food page's strip
export const catalogues: Catalogue[] = [
  ['fruit', 'fruit', 'fruit'],
  ['vegetables', 'vegetables', 'vegetables'],
  ['legumes', 'legumes', 'legumes'],
  ['grains', 'grains', 'grains'],
  ['meat', 'meat & fish', 'meat'],
  ['dairy', 'dairy', 'dairy'],
  ['nuts', 'nuts & seeds', 'nuts&seeds'],
  ['herbs', 'herbs & spices', 'herbs&spices'],
].map(([id, label, folder]) => ({ id, label, items: itemsOf(folder), chapters: chaptersOf(folder) }))

export const catalogueHref = (catalogue: Catalogue) => `#food/${catalogue.id}`
export const itemHref = (catalogue: Catalogue, item: Item) => `${catalogueHref(catalogue)}/${item.id}`
export const chapterHref = (catalogue: Catalogue, chapter: Chapter) => `${catalogueHref(catalogue)}/kapitola-${chapter.number}`

// What a #food/<catalogue>… address shows: a chapter or an item, the first item for anything else
export function findCatalogueRoute(hash: string) {
  const catalogue = catalogues.find((entry) => hash === catalogueHref(entry) || hash.startsWith(`${catalogueHref(entry)}/`))
  if (!catalogue) return undefined
  return {
    catalogue,
    chapter: catalogue.chapters.find((entry) => chapterHref(catalogue, entry) === hash),
    item: catalogue.items.find((entry) => itemHref(catalogue, entry) === hash) ?? catalogue.items[0],
  }
}

export type CatalogueRoute = NonNullable<ReturnType<typeof findCatalogueRoute>>
