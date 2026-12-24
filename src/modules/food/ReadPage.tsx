import { useState } from 'react'
import Markdown from 'react-markdown'
import Page from '../../components/Page'
import { readSectionHref, readSections, type Read } from './reads'

// The template every read shares: a back link to its section, its title, then its text. A read with
// parts shows them with the same arrows as the pictures of the catalogues.
function ReadPage({ read }: { read: Read }) {
  const label = readSections.find((section) => section.id === read.section)?.label
  const [current, setCurrent] = useState(0)
  const count = read.parts.length
  const step = (by: number) => setCurrent((current + by + count) % count)
  const text = read.parts[current] ?? ''

  return (
    <Page className="reading-page compact-page" mainClassName="reading-content read-content" footer={`food / ${label} / ${read.title}`}>
      <section className="reading-section">
        <a className="back-link" href={readSectionHref(read.section)}>{label}</a>
        <article className="markdown-doc" lang="cs">
          <h1>{read.title}</h1>
          {text.trim() ? <Markdown>{text}</Markdown> : <p className="empty-note">nothing here yet</p>}
        </article>
        {count > 1 && (
          <div className="catalogue-steps reading-steps">
            <button type="button" className="catalogue-arrow" aria-label="Previous part" onClick={() => step(-1)}>←</button>
            <span>{current + 1} / {count}</span>
            <button type="button" className="catalogue-arrow" aria-label="Next part" onClick={() => step(1)}>→</button>
          </div>
        )}
      </section>
    </Page>
  )
}

export default ReadPage
