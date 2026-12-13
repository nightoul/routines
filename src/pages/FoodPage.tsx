import Page from '../components/Page'
import { twoDigits } from '../components/twoDigits'
import Catalogue from './food/herbs/Catalogue'
import { type Chapter } from './food/herbs/chapters'
import { type Herb } from './food/herbs/herbs'
import { readHref, reads } from './food/reads/reads'
import { categories } from './food/recipes/recipes'

// #food shows the recipes, #food/herbs the catalogue of herbs and spices,
// #food/reads the reads (articles about food topics)
const sections = [
  { id: 'recipes', label: 'recipes', href: '#food' },
  { id: 'herbs', label: 'herbs & spices', href: '#food/herbs' },
  { id: 'reads', label: 'more reads', href: '#food/reads' },
] as const

type FoodSection = (typeof sections)[number]['id']

function Recipes() {
  return (
    <div className="recipe-catalog" aria-label="Recipe categories">
      {categories.map((category, index) => (
        <section className={`recipe-category ${category.className}`} key={category.name}>
          <div className="category-heading"><span>{twoDigits(index + 1)}</span><h2>{category.name}</h2></div>
          <ol>
            {category.recipes.map((recipe) => (
              <li key={recipe.href}><a href={recipe.href}>{recipe.name}<span>↗</span></a></li>
            ))}
            {Array.from({ length: category.comingSoon }, (_, slot) => (
              <li key={`coming-soon-${slot}`}><span className="recipe-placeholder">coming soon</span></li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}

function Reads() {
  if (reads.length === 0) return <p className="empty-note">nothing here yet</p>
  return (
    <ul className="reads-list">
      {reads.map((read) => <li key={read.id}><a href={readHref(read)}>{read.title}<span>↗</span></a></li>)}
    </ul>
  )
}

function FoodPage({ section, herb, chapter }: { section: FoodSection, herb?: Herb, chapter?: Chapter }) {
  // herbs & spices has its own layout: its pages are kept short enough not to scroll, but on a
  // small screen they still can, unlike the other two sections, which are fixed to its height
  const className = section === 'herbs' ? 'food-page herbs-page' : 'food-page compact-page'

  return (
    <Page className={className} mainClassName="food-content" footer={`food / ${sections.find((entry) => entry.id === section)?.label}`}>
      <nav className="page-switch" aria-label="Food">
        {sections.map((entry) => (
          <a key={entry.id} href={entry.href} aria-current={entry.id === section ? 'page' : undefined}>{entry.label}</a>
        ))}
      </nav>
      {section === 'recipes' && <Recipes />}
      {section === 'reads' && <Reads />}
      {section === 'herbs' && <Catalogue herb={herb} chapter={chapter} />}
    </Page>
  )
}

export default FoodPage
