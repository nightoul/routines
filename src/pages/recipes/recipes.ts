import type { ComponentType } from 'react'
import VlockyPage from './breakfast/VlockyPage'
import PeceneHroznyPage from './lunch/PeceneHroznyPage'
import CizrnovySalatPage from './salads/CizrnovySalatPage'
import BrokolicovaPage from './soups/BrokolicovaPage'
import CockovaPage from './soups/CockovaPage'
import DynovaPage from './soups/DynovaPage'
import MrkvovaPage from './soups/MrkvovaPage'
import SpenatovaPage from './soups/SpenatovaPage'

// Every recipe page lives in src/pages/recipes/<category>/<Name>Page.tsx.
// Listing it here puts it on the recipes index and gives it its #recipes/<category>/<name> route.
export type Recipe = {
  name: string
  href: string
  page: ComponentType
}

type Category = {
  name: string
  className: string
  recipes: Recipe[]
  comingSoon: number
}

export const categories: Category[] = [
  {
    name: 'breakfast',
    className: 'breakfast',
    recipes: [
      { name: 'vločky', href: '#recipes/breakfast/vlocky', page: VlockyPage },
    ],
    comingSoon: 1,
  },
  {
    name: 'lunch / dinner',
    className: 'lunch',
    recipes: [
      { name: 'pečené hrozny', href: '#recipes/lunch/pecene-hrozny', page: PeceneHroznyPage },
    ],
    comingSoon: 3,
  },
  {
    name: 'salads',
    className: 'salads',
    recipes: [
      { name: 'cizrnový salát', href: '#recipes/salads/cizrnovy-salat', page: CizrnovySalatPage },
    ],
    comingSoon: 1,
  },
  {
    name: 'soups',
    className: 'soups',
    recipes: [
      { name: 'špenátová', href: '#recipes/soups/spenatova', page: SpenatovaPage },
      { name: 'čočková', href: '#recipes/soups/cockova', page: CockovaPage },
      { name: 'brokolicová', href: '#recipes/soups/brokolicova', page: BrokolicovaPage },
      { name: 'dýňová', href: '#recipes/soups/dynova', page: DynovaPage },
      { name: 'mrkvová', href: '#recipes/soups/mrkvova', page: MrkvovaPage },
    ],
    comingSoon: 0,
  },
  {
    name: 'other',
    className: 'other',
    recipes: [],
    comingSoon: 3,
  },
]

export const recipes = categories.flatMap((category) => category.recipes)
