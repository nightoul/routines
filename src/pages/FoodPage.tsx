import Page from '../components/Page'
import { twoDigits } from '../components/twoDigits'
import Catalogue from './food/Catalogue'
import { catalogueHref, catalogues, type CatalogueRoute } from './food/catalogues'
import { readHref, reads } from './food/morereads/reads'
import { categories } from './food/recipes/recipes'

// #food shows the recipes, #food/<id> a catalogue (fruit, vegetables, legumes, herbs & spices),
// #food/reads the reads (articles about food topics)
const sections = [
  { id: 'recipes', label: 'recipes', href: '#food' },
  ...catalogues.map((catalogue) => ({ id: catalogue.id, label: catalogue.label, href: catalogueHref(catalogue) })),
  { id: 'reads', label: 'more reads', href: '#food/reads' },
]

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
      {reads.map((read) => <li key={read.id}><a href={readHref(read)}>{read.title}<span>{read.long && <i title="long text, shown in parts">↔</i>}↗</span></a></li>)}
    </ul>
  )
}

// a catalogue comes with its route; otherwise it's the recipes or the reads
function FoodPage({ section, route }: { section?: 'recipes' | 'reads', route?: CatalogueRoute }) {
  const current = route?.catalogue.id ?? section
  // the catalogues have their own layout: their pages are kept short enough not to scroll, but on
  // a small screen they still can, unlike the other two sections, which are fixed to its height
  const className = route ? 'food-page catalogue-page' : 'food-page compact-page'

  return (
    <Page className={className} mainClassName="food-content" footer={`food / ${sections.find((entry) => entry.id === current)?.label}`}>
      <nav className="page-switch" aria-label="Food">
        {sections.map((entry) => (
          <a key={entry.id} href={entry.href} aria-current={entry.id === current ? 'page' : undefined}>{entry.label}</a>
        ))}
      </nav>
      {section === 'recipes' && <Recipes />}
      {section === 'reads' && <Reads />}
      {route && <Catalogue catalogue={route.catalogue} item={route.item} chapter={route.chapter} />}
    </Page>
  )
}

export default FoodPage
