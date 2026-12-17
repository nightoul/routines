import Markdown from 'react-markdown'
import Page from '../../../components/Page'
import type { Read } from './reads'

// The template every read shares: a back link to the reads, its title, then its text.
function ReadPage({ read }: { read: Read }) {
  return (
    <Page className="reading-page" mainClassName="reading-content" footer={`food / more reads / ${read.title}`}>
      <section className="reading-section">
        <a className="back-link" href="#food/reads">more reads</a>
        <article className="markdown-doc">
          <h1>{read.title}</h1>
          {read.text.trim() ? <Markdown>{read.text}</Markdown> : <p className="empty-note">nothing here yet</p>}
        </article>
      </section>
    </Page>
  )
}

export default ReadPage
