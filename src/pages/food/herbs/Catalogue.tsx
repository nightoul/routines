import { useState } from 'react'
import Markdown from 'react-markdown'
import { chapterHref, chapters, type Chapter } from './chapters'
import { alphabet, herbHref, herbs, type Herb } from './herbs'

const SLOTS = 4

function Carousel({ name, pictures }: { name: string, pictures: string[] }) {
  const [current, setCurrent] = useState(0)
  const picture = pictures[current]
  const step = (by: number) => setCurrent((current + by + pictures.length) % pictures.length)

  return (
    <div className="herb-carousel">
      <div className="herb-frame">
        {picture ? <img src={picture} alt={name} /> : <p className="empty-note">no pictures yet</p>}
      </div>
      {pictures.length > 1 && (
        <div className="herb-steps">
          <button type="button" className="herb-arrow" aria-label="Previous picture" onClick={() => step(-1)}>←</button>
          <span>{current + 1} / {pictures.length}</span>
          <button type="button" className="herb-arrow" aria-label="Next picture" onClick={() => step(1)}>→</button>
        </div>
      )}
      <div className="herb-slots">
        {Array.from({ length: Math.max(SLOTS, pictures.length) }, (_, slot) => pictures[slot] ? (
          <button type="button" key={slot} aria-label={`Picture ${slot + 1}`} aria-current={slot === current} onClick={() => setCurrent(slot)}>
            <img src={pictures[slot]} alt="" />
          </button>
        ) : <span key={slot} />)}
      </div>
    </div>
  )
}

function Chapters({ current }: { current?: Chapter }) {
  return (
    <nav className="herb-chapters" aria-label="Chapters">
      {chapters.map((chapter) => (
        <a key={chapter.number} href={chapterHref(chapter)} aria-current={chapter === current ? 'page' : undefined}>{chapter.title}</a>
      ))}
    </nav>
  )
}

// the letters; the one of the item on screen is marked
function Alphabet({ current }: { current?: string }) {
  return (
    <nav className="herb-alphabet" aria-label="Alphabet">
      {alphabet.map((letter) => {
        const first = herbs.find((entry) => entry.letter === letter)
        return first
          ? <a key={letter} href={herbHref(first)} aria-current={letter === current ? 'true' : undefined}>{letter}</a>
          : <span key={letter}>{letter}</span>
      })}
    </nav>
  )
}

function Entry({ herb }: { herb?: Herb }) {
  if (!herb) return <p className="empty-note">nothing here yet</p>
  // the arrow goes through the items under the same letter, round and round
  const sameLetter = herbs.filter((entry) => entry.letter === herb.letter)
  const next = sameLetter[(sameLetter.indexOf(herb) + 1) % sameLetter.length]

  return (
    <div className="herb-entry">
      <Carousel key={herb.id} name={herb.name} pictures={herb.pictures} />
      <div className="herb-text">
        {next === herb
          ? <span className="herb-arrow herb-next" aria-hidden="true">→</span>
          : <a className="herb-arrow herb-next" href={herbHref(next)} aria-label={`Next: ${next.name}`}>→</a>}
        <article className="markdown-doc"><Markdown>{herb.text}</Markdown></article>
      </div>
    </div>
  )
}

// the chapter in the address takes the place of the item under the two strips
function Catalogue({ herb, chapter }: { herb?: Herb, chapter?: Chapter }) {
  return (
    <>
      <Chapters current={chapter} />
      <Alphabet current={chapter ? undefined : herb?.letter} />
      {chapter ? (
        <article className="markdown-doc herb-chapter" aria-label={chapter.title}>
          {chapter.text ? <Markdown>{chapter.text}</Markdown> : <p className="empty-note">nothing here yet</p>}
        </article>
      ) : <Entry herb={herb} />}
    </>
  )
}

export default Catalogue
