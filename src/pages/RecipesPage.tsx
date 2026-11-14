const categories = [
  { name: 'breakfast', number: '01', className: 'breakfast', recipes: ['vločky', 'coming soon'] },
  { name: 'lunch / dinner', number: '02', className: 'lunch', recipes: ['pečené hrozny', 'coming soon', 'coming soon', 'coming soon'] },
  { name: 'salads', number: '03', className: 'salads', recipes: ['cizrnový salát', 'coming soon'] },
  { name: 'soups', number: '04', className: 'soups', recipes: ['špenátová', 'čočková', 'brokolicová', 'dýňová', 'mrkvová'] },
  { name: 'other', number: '05', className: 'other', recipes: ['coming soon', 'coming soon', 'coming soon'] },
]

const recipeLinks: Record<string, string> = {
  'vločky': '#recipes/breakfast/vlocky',
  'pečené hrozny': '#recipes/lunch/pecene-hrozny',
  'cizrnový salát': '#recipes/salads/cizrnovy-salat',
  'špenátová': '#recipes/soups/spenatova',
  'čočková': '#recipes/soups/cockova',
  'brokolicová': '#recipes/soups/brokolicova',
  'dýňová': '#recipes/soups/dynova',
  'mrkvová': '#recipes/soups/mrkvova',
}

function RecipesPage() {
  return (
    <div className="site recipes-index-page compact-page">
      <header><a className="brand" href="#">routines</a></header>
      <main className="recipes-index-content">
        <div className="recipe-catalog" aria-label="Recipe categories">
          {categories.map((category) => (
            <section className={`recipe-category ${category.className}`} key={category.name}>
              <div className="category-heading"><span>{category.number}</span><h2>{category.name}</h2></div>
              <ol>
                {category.recipes.map((recipe, index) => {
                  const href = recipeLinks[recipe]
                  return (
                    <li key={`${recipe}-${index}`}>
                      {href ? <a href={href}>{recipe}<span>↗</span></a> : <span className="recipe-placeholder">{recipe}</span>}
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>
      </main>
      <footer><span>05 categories</span></footer>
    </div>
  )
}

export default RecipesPage
