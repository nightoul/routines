import Markdown from 'react-markdown'
import Page from '../../components/Page'
import { pedalHref, type Pedal } from './pedals'
import type { Section } from './sections'

// The template every pedal page shares: its manual, with the sections listed on the left and
// the chosen one on the right.
function PedalPage({ pedal, sections, section }: { pedal: Pedal, sections: Section[], section?: Section }) {
  return (
    <Page className="tab-page" mainClassName="tab-content pedal-content" footer={`gear / ${pedal.name}${section ? ` / ${section.title}` : ''}`}>
      <a className="recipe-back" href="#gear">gear</a>
      {section ? (
        <div className="pedal-manual">
          <nav className="pedal-sections" aria-label="Manual sections">
            {sections.map((entry) => (
              <a key={entry.id} href={pedalHref(pedal, entry)} aria-current={entry === section ? 'page' : undefined}>{entry.title}</a>
            ))}
          </nav>
          <article className="pedal-doc">{section.text.trim() ? <Markdown>{section.text}</Markdown> : <p className="empty-note">nothing here yet</p>}</article>
        </div>
      ) : <p className="empty-note">no manual sections yet</p>}
    </Page>
  )
}

export default PedalPage
