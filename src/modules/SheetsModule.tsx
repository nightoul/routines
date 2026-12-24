import Page from '../components/Page'
import SongTable from '../components/SongTable'
import { sectionHref, sections, type Section } from './sheets/songs'

function SheetsModule({ section }: { section: Section }) {
  return (
    <Page className="table-page tabs-page" mainClassName="table-content" footer={`sheets / ${section.id}`}>
      <nav className="page-switch" aria-label="Tables">
        {sections.map((entry) => (
          <a key={entry.id} href={sectionHref(entry)} aria-current={entry === section ? 'page' : undefined}>{entry.id}</a>
        ))}
      </nav>
      <SongTable key={section.id} id={`sheets-${section.id}`} songs={section.songs} byArtist={section.byArtist} byKey={section.byKey} />
    </Page>
  )
}

export default SheetsModule
