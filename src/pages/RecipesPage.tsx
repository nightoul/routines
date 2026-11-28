import Page from '../components/Page'
import { categories } from './recipes/recipes'

const twoDigits = (count: number) => String(count).padStart(2, '0')

function RecipesPage() {
  return (
    <Page className="recipes-index-page compact-page" mainClassName="recipes-index-content" footer={`${twoDigits(categories.length)} categories`}>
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
    </Page>
  )
}

export default RecipesPage
