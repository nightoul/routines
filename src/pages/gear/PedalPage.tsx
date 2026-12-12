import Markdown from 'react-markdown'
import Page from '../../components/Page'
import type { PedalFile } from './files'
import { pedalHref, type Pedal } from './pedals'
import type { Section } from './sections'

type PedalPageProps = { pedal: Pedal, sections: Section[], section?: Section, files: PedalFile[] }

// The template every pedal page shares: its manual, with the sections and attached files listed
// on the left and the chosen section on the right.
function PedalPage({ pedal, sections, section, files }: PedalPageProps) {
  return (
    <Page className="tab-page" mainClassName="tab-content pedal-content" footer={`gear / ${pedal.name}${section ? ` / ${section.title}` : ''}`}>
      <a className="back-link" href="#gear">gear</a>
      <div className="pedal-manual">
        <aside className="pedal-side">
          {sections.length > 0 && (
            <nav className="pedal-sections" aria-label="Manual sections">
              {sections.map((entry) => (
                <a key={entry.id} href={pedalHref(pedal, entry)} aria-current={entry === section ? 'page' : undefined}>{entry.title}</a>
              ))}
            </nav>
          )}
          {files.length > 0 && (
            <section className="pedal-files" aria-labelledby="pedal-files-title">
              <p id="pedal-files-title">files</p>
              {files.map((file) => <a key={file.url} href={file.url} target="_blank" rel="noreferrer">{file.name} ↗</a>)}
            </section>
          )}
        </aside>
        <article className="markdown-doc">
          {!section ? <p className="empty-note">no manual sections yet</p>
            : section.text.trim() ? <Markdown>{section.text}</Markdown>
            : <p className="empty-note">nothing here yet</p>}
        </article>
      </div>
    </Page>
  )
}

export default PedalPage
