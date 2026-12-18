import { useLayoutEffect, useRef, useState } from 'react'
import Markdown from 'react-markdown'
import { alphabet, chapterHref, itemHref, type Catalogue as CatalogueData, type Chapter, type Item } from './catalogues'

const SLOTS = 4

function Carousel({ name, pictures }: { name: string, pictures: string[] }) {
  const [current, setCurrent] = useState(0)
  const picture = pictures[current]
  const step = (by: number) => setCurrent((current + by + pictures.length) % pictures.length)

  return (
    <div className="catalogue-carousel">
      <div className="catalogue-frame">
        {picture ? <img src={picture} alt={name} /> : <p className="empty-note">no pictures yet</p>}
      </div>
      {pictures.length > 1 && (
        <div className="catalogue-steps">
          <button type="button" className="catalogue-arrow" aria-label="Previous picture" onClick={() => step(-1)}>←</button>
          <span>{current + 1} / {pictures.length}</span>
          <button type="button" className="catalogue-arrow" aria-label="Next picture" onClick={() => step(1)}>→</button>
        </div>
      )}
      <div className="catalogue-slots">
        {Array.from({ length: Math.max(SLOTS, pictures.length) }, (_, slot) => pictures[slot] ? (
          <button type="button" key={slot} aria-label={`Picture ${slot + 1}`} aria-current={slot === current} onClick={() => setCurrent(slot)}>
            <img src={pictures[slot]} alt="" />
          </button>
        ) : <span key={slot} />)}
      </div>
    </div>
  )
}

function Chapters({ catalogue, current }: { catalogue: CatalogueData, current?: Chapter }) {
  return (
    <nav className="catalogue-chapters" aria-label="Chapters">
      {catalogue.chapters.map((chapter) => (
        <a key={chapter.number} href={chapterHref(catalogue, chapter)} aria-current={chapter === current ? 'page' : undefined}>{chapter.title}</a>
      ))}
    </nav>
  )
}

// the letters; the one of the item on screen is marked
function Alphabet({ catalogue, current }: { catalogue: CatalogueData, current?: string }) {
  return (
    <nav className="catalogue-alphabet" aria-label="Alphabet">
      {alphabet.map((letter) => {
        const first = catalogue.items.find((entry) => entry.letter === letter)
        return first
          ? <a key={letter} href={itemHref(catalogue, first)} aria-current={letter === current ? 'true' : undefined}>{letter}</a>
          : <span key={letter}>{letter}</span>
      })}
    </nav>
  )
}

function Entry({ catalogue, item }: { catalogue: CatalogueData, item?: Item }) {
  if (!item) return <p className="empty-note">nothing here yet</p>
  // the arrow goes through the items under the same letter, round and round
  const sameLetter = catalogue.items.filter((entry) => entry.letter === item.letter)
  const next = sameLetter[(sameLetter.indexOf(item) + 1) % sameLetter.length]

  return (
    <div className="catalogue-entry">
      <Carousel key={`${catalogue.id}/${item.id}`} name={item.name} pictures={item.pictures} />
      <div className="catalogue-text">
        {next === item
          ? <span className="catalogue-arrow catalogue-next" aria-hidden="true">→</span>
          : <a className="catalogue-arrow catalogue-next" href={itemHref(catalogue, next)} aria-label={`Next: ${next.name}`}>→</a>}
        <article className="markdown-doc"><Markdown>{item.text}</Markdown></article>
      </div>
    </div>
  )
}

// A chapter that is taller than the room it has flows into columns side by side, so that the
// page never has to scroll. The class is set on the element itself, since it depends on the size.
function ChapterText({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const fit = () => {
      element.classList.remove('in-columns')
      if (element.scrollHeight > element.clientHeight) element.classList.add('in-columns')
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [chapter])

  return (
    <article ref={ref} className="markdown-doc catalogue-chapter" lang="cs" aria-label={chapter.title}>
      {chapter.text ? <Markdown>{chapter.text}</Markdown> : <p className="empty-note">nothing here yet</p>}
    </article>
  )
}

// the chapter in the address takes the place of the item under the two strips
function Catalogue({ catalogue, item, chapter }: { catalogue: CatalogueData, item?: Item, chapter?: Chapter }) {
  return (
    <>
      <Chapters catalogue={catalogue} current={chapter} />
      <Alphabet catalogue={catalogue} current={chapter ? undefined : item?.letter} />
      {chapter ? <ChapterText chapter={chapter} /> : <Entry catalogue={catalogue} item={item} />}
    </>
  )
}

export default Catalogue
