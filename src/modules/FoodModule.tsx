import { Fragment } from 'react'
import Page from '../components/Page'
import { twoDigits } from '../components/twoDigits'
import Catalogue from './food/Catalogue'
import { catalogueHref, catalogues, type CatalogueRoute } from './food/catalogues'
import ReadView from './food/ReadView'
import { readSectionHref, readSections, type Read, type ReadSection } from './food/reads'
import { categories } from './food/recipes/recipes'

// #food shows the recipes, #food/<id> a catalogue (fruit, vegetables, legumes, grains, meat & fish, dairy,
// nuts & seeds, herbs & spices) or the readings, a section of articles
const order = ['recipes', 'readings', 'fruit', 'vegetables', 'legumes', 'grains', 'meat', 'dairy', 'nuts', 'herbs']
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
            {category.cards?.map((card) => (
              <li key={card.url}><a href={card.url} download={card.fileName}>{card.name}<span>↓</span></a></li>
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

// a catalogue comes with its route; otherwise it's the recipes or a section of articles, which
// shows the chosen article, or the first one
function FoodModule({ section, read, route }: { section?: 'recipes' | ReadSection['id'], read?: Read, route?: CatalogueRoute }) {
  const current = route?.catalogue.id ?? section
  // the catalogues have their own layout: their pages are kept short enough not to scroll, but on
  // a small screen they still can, unlike the recipes and the sections of articles, which are fixed to its height
  const className = route ? 'food-page catalogue-page' : 'food-page compact-page'
  const readSection = readSections.find((entry) => entry.id === section)
  const shown = read ?? readSection?.reads[0]
  const label = sections.find((entry) => entry.id === current)?.label

  return (
    <Page className={className} mainClassName={readSection ? 'food-content read-content' : 'food-content'} footer={`food / ${label}${shown ? ` / ${shown.title}` : ''}`}>
      <nav className="page-switch" aria-label="Food">
        {sections.map((entry) => (
          <Fragment key={entry.id}>
            <a href={entry.href} aria-current={entry.id === current ? 'page' : undefined}>{entry.label}</a>
            {entry.id === 'readings' && <span className="page-switch-divider" aria-hidden="true" />}
          </Fragment>
        ))}
      </nav>
      {section === 'recipes' && <Recipes />}
      {readSection && <ReadView key={`${readSection.id}/${shown?.id}`} section={readSection} read={shown} />}
      {route && <Catalogue catalogue={route.catalogue} item={route.item} chapter={route.chapter} />}
    </Page>
  )
}

export default FoodModule
