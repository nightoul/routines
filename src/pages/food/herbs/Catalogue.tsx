import { useState } from 'react'
import Markdown from 'react-markdown'
import { alphabet, herbHref, herbs, type Herb, type Picture } from './herbs'

const SLOTS = 4

function Carousel({ name, pictures }: { name: string, pictures: Picture[] }) {
  const [current, setCurrent] = useState(0)
  const picture = pictures[current]
  const step = (by: number) => setCurrent((current + by + pictures.length) % pictures.length)

  return (
    <div className="herb-carousel">
      <div className="herb-frame">
        {picture ? <img src={picture.url} alt={name} /> : <p className="empty-note">no pictures yet</p>}
      </div>
      {pictures.length > 1 && (
        <div className="herb-steps">
          <button type="button" aria-label="Previous picture" onClick={() => step(-1)}>←</button>
          <span>{current + 1} / {pictures.length}</span>
          <button type="button" aria-label="Next picture" onClick={() => step(1)}>→</button>
        </div>
      )}
      <div className="herb-slots">
        {Array.from({ length: Math.max(SLOTS, pictures.length) }, (_, slot) => pictures[slot] ? (
          <button type="button" key={slot} aria-label={`Picture ${slot + 1}`} aria-current={slot === current} onClick={() => setCurrent(slot)}>
            <img src={pictures[slot].url} alt="" />
          </button>
        ) : <span key={slot} />)}
      </div>
      {picture?.credit && (
        <a className="herb-credit" href={picture.credit.source} target="_blank" rel="noreferrer">{picture.credit.author} · {picture.credit.license}</a>
      )}
    </div>
  )
}

function Catalogue({ herb }: { herb?: Herb }) {
  if (!herb) return <p className="empty-note">nothing here yet</p>
  const sameLetter = herbs.filter((entry) => entry.letter === herb.letter)

  return (
    <>
      <nav className="herb-alphabet" aria-label="Alphabet">
        {alphabet.map((letter) => {
          const first = herbs.find((entry) => entry.letter === letter)
          return first
            ? <a key={letter} href={herbHref(first)} aria-current={letter === herb.letter ? 'true' : undefined}>{letter}</a>
            : <span key={letter}>{letter}</span>
        })}
      </nav>
      {sameLetter.length > 1 && (
        <nav className="page-switch" aria-label="Items">
          {sameLetter.map((entry) => <a key={entry.id} href={herbHref(entry)} aria-current={entry.id === herb.id ? 'page' : undefined}>{entry.name}</a>)}
        </nav>
      )}
      <div className="herb-entry">
        <Carousel key={herb.id} name={herb.name} pictures={herb.pictures} />
        <article className="markdown-doc"><Markdown>{herb.text}</Markdown></article>
      </div>
    </>
  )
}

export default Catalogue
