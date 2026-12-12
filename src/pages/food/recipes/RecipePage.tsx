import type { ReactNode } from 'react'
import Page from '../../../components/Page'

function RecipePage({ category, name, children }: { category: string, name: string, children?: ReactNode }) {
  return (
    <Page className="reading-page compact-page" mainClassName="reading-content" footer={`${category} / ${name}`}>
      <section className="reading-section">
        <a className="back-link" href="#food">food</a>
        {children}
      </section>
    </Page>
  )
}

export default RecipePage
