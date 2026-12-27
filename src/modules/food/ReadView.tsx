import { useState } from 'react'
import Markdown from 'react-markdown'
import { readHref, type Read, type ReadSection } from './reads'

// The readings, a section of articles: its articles are listed on the left, like the
// sections of a pedal manual, under a miniheader per group, and the chosen one is shown on the
// right. An article with parts shows them with the same arrows as the pictures of the catalogues.
function ReadView({ section, read }: { section: ReadSection, read?: Read }) {
  const [current, setCurrent] = useState(0)
  const count = read?.parts.length ?? 0
  const step = (by: number) => setCurrent((current + by + count) % count)
  const text = read?.parts[current] ?? ''

  return (
    <div className="read-layout">
      <aside className="pedal-side">
        <nav className="pedal-sections" aria-label={section.label}>
          {section.groups.map((group, index) => (
            <div className="read-group" key={group.label ?? index}>
              {group.label && <p>{group.label}</p>}
              {group.reads.map((entry) => (
                <a key={entry.id} href={readHref(entry)} aria-current={entry === read ? 'page' : undefined}>{entry.title}</a>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="read-main">
        {read ? (
          <article className="markdown-doc" lang="cs">
            <h1>{read.title}</h1>
            {text.trim() ? <Markdown>{text}</Markdown> : <p className="empty-note">nothing here yet</p>}
          </article>
        ) : <p className="empty-note">nothing here yet</p>}
        {count > 1 && (
          <div className="catalogue-steps reading-steps">
            <button type="button" className="catalogue-arrow" aria-label="Previous part" onClick={() => step(-1)}>←</button>
            <span>{current + 1} / {count}</span>
            <button type="button" className="catalogue-arrow" aria-label="Next part" onClick={() => step(1)}>→</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReadView
