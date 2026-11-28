import type { ReactNode } from 'react'
import Page from '../../components/Page'

function TabPage({ artist, title, meta, children }: { artist: string, title: string, meta?: string, children?: ReactNode }) {
  return (
    <Page className="tab-page" mainClassName="tab-content" footer={`tabs / ${artist} / ${title}`}>
      <a className="recipe-back" href="#tabs">tabs</a>
      <p className="tab-artist">{artist}</p>
      <div className="tab-heading">
        <h2 className="tab-title">{title}</h2>
        {meta && <p className="tab-meta">{meta}</p>}
      </div>
      {children}
    </Page>
  )
}

export default TabPage
