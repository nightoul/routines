// The catalogue of herbs and spices. Each item has its own folder here, food/herbs/<id>/:
//   info.md      the text; its first "# " line is the item's full name and decides its letter,
//                and the line under it holds the English, Latin, Russian and Portuguese names
//   images/      its pictures, shown in file name order
//   credits.json optional, author and license for pictures that are not our own
// It is shown at #food/herbs/<id>.
export type Picture = { url: string, credit?: { author: string, license: string, source: string } }
export type Herb = { id: string, name: string, letter: string, text: string, pictures: Picture[] }

const texts = import.meta.glob<string>('./*/info.md', { query: '?raw', import: 'default', eager: true })
const images = import.meta.glob<string>('./*/images/*.{jpg,jpeg,png,webp}', { query: '?url', import: 'default', eager: true })
const credits = import.meta.glob<Record<string, Picture['credit']>>('./*/credits.json', { import: 'default', eager: true })

// The Czech alphabet, where "ch" is a letter of its own, without the long vowels and without
// the letters no herb or spice name starts with (ě, ň, q, ť)
export const alphabet = 'a b c č d ď e f g h ch i j k l m n o p r ř s š t u v w x y z ž'.split(' ')

// a name starting with a long vowel is listed under the short one: úhorník under u
const short: Record<string, string> = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ů: 'u', ý: 'y' }

function letterOf(name: string) {
  const lower = name.toLowerCase()
  return lower.startsWith('ch') ? 'ch' : short[lower[0]] ?? lower[0]
}

function picturesOf(id: string): Picture[] {
  const prefix = `./${id}/images/`
  return Object.keys(images)
    .filter((path) => path.startsWith(prefix))
    .sort()
    .map((path) => ({ url: images[path], credit: credits[`./${id}/credits.json`]?.[path.slice(prefix.length)] }))
}

export const herbs: Herb[] = Object.entries(texts)
  .map(([path, text]) => {
    const id = path.split('/')[1]
    const name = text.match(/^#[ \t]+(.+)/)?.[1].trim() ?? id
    return { id, name, letter: letterOf(name), text, pictures: picturesOf(id) }
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'cs'))

export const herbHref = (herb: Herb) => `#food/herbs/${herb.id}`

// the item in the address, or the first one for #food/herbs itself
export const findHerb = (hash: string): Herb | undefined => herbs.find((herb) => herbHref(herb) === hash) ?? herbs[0]
