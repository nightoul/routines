import Page from '../components/Page'
import { twoDigits } from '../components/twoDigits'
import Catalogue from './food/Catalogue'
import { catalogueHref, catalogues, type CatalogueRoute } from './food/catalogues'
import { readHref, readSectionHref, readSections, type ReadSection } from './food/reads'
import { categories } from './food/recipes/recipes'

// #food shows the recipes, #food/<id> a catalogue (fruit, vegetables, herbs & spices) or a list of
// articles (nutrients, legumes, grains, meat, dairy, more reads)
const order = ['recipes', 'nutrients', 'fruit', 'vegetables', 'legumes', 'grains', 'meat', 'dairy', 'herbs', 'reads']
const sections = [
  { id: 'recipes', label: 'recipes', href: '#food' },
  ...readSections.map((section) => ({ id: section.id, label: section.label, href: readSectionHref(section) })),
  ...catalogues.map((catalogue) => ({ id: catalogue.id, label: catalogue.label, href: catalogueHref(catalogue) })),
].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))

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

function Reads({ section }: { section: ReadSection }) {
  if (section.reads.length === 0) return <p className="empty-note">nothing here yet</p>
  return (
    <ul className="reads-list">
      {section.reads.map((read) => <li key={read.id}><a href={readHref(read)}>{read.title}<span>↗</span></a></li>)}
    </ul>
  )
}

// a catalogue comes with its route; otherwise it's the recipes or a list of articles
function FoodModule({ section, route }: { section?: 'recipes' | ReadSection['id'], route?: CatalogueRoute }) {
  const current = route?.catalogue.id ?? section
  // the catalogues have their own layout: their pages are kept short enough not to scroll, but on
  // a small screen they still can, unlike the recipes and the lists of reads, which are fixed to its height
  const className = route ? 'food-page catalogue-page' : 'food-page compact-page'

  return (
    <Page className={className} mainClassName="food-content" footer={`food / ${sections.find((entry) => entry.id === current)?.label}`}>
      <nav className="page-switch" aria-label="Food">
        {sections.map((entry) => (
          <a key={entry.id} href={entry.href} aria-current={entry.id === current ? 'page' : undefined}>{entry.label}</a>
        ))}
      </nav>
      {section === 'recipes' && <Recipes />}
      {readSections.map((entry) => section === entry.id && <Reads key={entry.id} section={entry} />)}
      {route && <Catalogue catalogue={route.catalogue} item={route.item} chapter={route.chapter} />}
    </Page>
  )
}

export default FoodModule
