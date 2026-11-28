import type { ReactNode } from 'react'
import Page from '../../components/Page'

function RecipePage({ category, name, children }: { category: string, name: string, children?: ReactNode }) {
  return (
    <Page className="recipe-page compact-page" mainClassName="recipe-content" footer={`${category} / ${name}`}>
      <section className="recipe-section">
        <a className="recipe-back" href="#recipes">recepty</a>
        {children}
      </section>
    </Page>
  )
}

export default RecipePage
