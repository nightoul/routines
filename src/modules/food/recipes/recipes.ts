import type { ComponentType } from 'react'
import VlockyPage from './breakfast/VlockyPage'
import PeceneHroznyPage from './lunch/PeceneHroznyPage'
import CizrnovySalatPage from './salads/CizrnovySalatPage'
import BrokolicovaPage from './soups/BrokolicovaPage'
import CockovaPage from './soups/CockovaPage'
import DynovaPage from './soups/DynovaPage'
import MrkvovaPage from './soups/MrkvovaPage'
import SpenatovaPage from './soups/SpenatovaPage'

// Every recipe page lives in src/modules/food/recipes/<category>/<Name>Page.tsx.
// Listing it here puts it on the food page's recipes and gives it its #food/recipes/<category>/<name> route.
export type Recipe = {
  name: string
  href: string
  page: ComponentType
}

// An A4 card: a PDF made elsewhere and put into recipes/cards/, offered for download. The file name
// gives the name shown: 02_tomato-soup.pdf is listed as "tomato soup", in the order of the numbers.
export type Card = { name: string, fileName: string, url: string }

type Category = {
  name: string
  className: string
  recipes: Recipe[]
  cards?: Card[]
  comingSoon: number
}

const cardFiles = import.meta.glob<string>('./cards/*.pdf', { query: '?url', import: 'default', eager: true })

const cards: Card[] = Object.entries(cardFiles)
  .map(([path, url]) => {
    const fileName = path.replace(/^.*\//, '')
    return { name: fileName.replace(/\.pdf$/, '').replace(/^\d+[-_]/, '').replaceAll(/[-_]/g, ' '), fileName, url }
  })
  .sort((a, b) => a.fileName.localeCompare(b.fileName, 'cs'))

export const categories: Category[] = [
  {
    name: 'breakfast',
    className: 'breakfast',
    recipes: [
      { name: 'vločky', href: '#food/recipes/breakfast/vlocky', page: VlockyPage },
    ],
    comingSoon: 1,
  },
  {
    name: 'lunch / dinner',
    className: 'lunch',
    recipes: [
      { name: 'pečené hrozny', href: '#food/recipes/lunch/pecene-hrozny', page: PeceneHroznyPage },
    ],
    comingSoon: 3,
  },
  {
    name: 'salads',
    className: 'salads',
    recipes: [
      { name: 'cizrnový salát', href: '#food/recipes/salads/cizrnovy-salat', page: CizrnovySalatPage },
    ],
    comingSoon: 1,
  },
  {
    name: 'soups',
    className: 'soups',
    recipes: [
      { name: 'špenátová', href: '#food/recipes/soups/spenatova', page: SpenatovaPage },
      { name: 'čočková', href: '#food/recipes/soups/cockova', page: CockovaPage },
      { name: 'brokolicová', href: '#food/recipes/soups/brokolicova', page: BrokolicovaPage },
      { name: 'dýňová', href: '#food/recipes/soups/dynova', page: DynovaPage },
      { name: 'mrkvová', href: '#food/recipes/soups/mrkvova', page: MrkvovaPage },
    ],
    comingSoon: 0,
  },
  {
    name: 'cards',
    className: 'cards',
    recipes: [],
    cards,
    comingSoon: cards.length ? 0 : 1,
  },
]

export const recipes = categories.flatMap((category) => category.recipes)
