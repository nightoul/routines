import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import Markdown from 'react-markdown'
import { alphabet, chapterHref, itemHref, type Catalogue as CatalogueData, type Chapter, type Item } from './catalogues'

// The pictures of an item, one at a time. The arrows sit on the picture and only appear when
// there is more than one.
function Carousel({ name, pictures }: { name: string, pictures: string[] }) {
  const [current, setCurrent] = useState(0)
  const picture = pictures[current]
  const step = (by: number) => setCurrent((current + by + pictures.length) % pictures.length)

  return (
    <div className="catalogue-frame">
      {picture ? <img src={picture} alt={name} /> : <p className="empty-note">no pictures yet</p>}
      {pictures.length > 1 && (
        <>
          <button type="button" className="picture-arrow previous" aria-label="Previous picture" onClick={() => step(-1)}>←</button>
          <button type="button" className="picture-arrow next" aria-label="Next picture" onClick={() => step(1)}>→</button>
        </>
      )}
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

// the letters; the one of the item on screen is marked. A letter with several items shows
// them in a small menu when hovered (or focused).
function Alphabet({ catalogue, current, item }: { catalogue: CatalogueData, current?: string, item?: Item }) {
  return (
    <nav className="catalogue-alphabet" aria-label="Alphabet">
      {alphabet.map((letter, index) => {
        const entries = catalogue.items.filter((entry) => entry.letter === letter)
        if (!entries.length) return <span key={letter}>{letter}</span>
        const link = <a href={itemHref(catalogue, entries[0])} aria-current={letter === current ? 'true' : undefined}>{letter}</a>
        if (entries.length === 1) return <span key={letter} className="letter">{link}</span>
        // the menu of the first and the last letters opens inwards, so that it stays on the page
        const side = index < 4 ? ' left' : index >= alphabet.length - 5 ? ' right' : ''
        return (
          <span key={letter} className={`letter with-menu${side}`}>
            {link}
            <ul className="letter-menu">
              {entries.map((entry) => (
                <li key={entry.id}><a href={itemHref(catalogue, entry)} aria-current={entry === item ? 'true' : undefined}>{entry.name}</a></li>
              ))}
            </ul>
          </span>
        )
      })}
    </nav>
  )
}

// The weight and the price of an item are written in its info.md like the other fields
// (**hmotnost:** 90 g, **cena:** 12 Kč). The price is shown in the top right corner; the weight is
// not shown at all (the line is only taken out of the text).
function takeFact(text: string, name: string): [string | undefined, string] {
  const line = new RegExp(`^\\*\\*${name}:\\*\\*[ \\t]*(.+)\\n?`, 'm')
  const value = text.match(line)?.[1].trim()
  return [value, value ? text.replace(line, '') : text]
}

// The nutrition line of an item (**výživové hodnoty (na 100 g):** 422 kcal, tuky 29,0 g (z toho nasycené
// 3,3 g), ...) is not shown as text: a small symbol right after the names opens the table of the nutrients.
function splitTopLevel(value: string): string[] {
  const parts: string[] = []
  let depth = 0
  let start = 0
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '(') depth++
    else if (value[i] === ')') depth--
    else if (value[i] === ',' && value[i + 1] === ' ' && depth === 0) { parts.push(value.slice(start, i).trim()); start = i + 1 }
  }
  parts.push(value.slice(start).trim())
  return parts.filter(Boolean)
}

type NutrientRow = { label: string, amount: string, sub?: { label: string, amount: string } }

function parseNutrition(line: string) {
  const match = line.match(/^\*\*výživové hodnoty(?: \(([^)]*)\))?:\*\*[ \t]*(.+)$/)
  if (!match) return undefined
  const [first, ...rest] = splitTopLevel(match[2].trim().replace(/\.$/, ''))
  if (!/kcal/.test(first ?? '')) return undefined
  const rows: NutrientRow[] = []
  for (const part of rest) {
    const row = part.match(/^(.+?)\s+([\d.,]+\s*[^\s(]+)(?:\s*\(z toho (.+?)\s+([\d.,]+\s*[^\s)]+)\))?$/)
    if (!row) return undefined
    rows.push({ label: row[1], amount: row[2], sub: row[3] ? { label: `z toho ${row[3]}`, amount: row[4] } : undefined })
  }
  return { per: match[1], energy: first, rows }
}

function Nutrition({ line }: { line: string }) {
  const nutrition = parseNutrition(line)
  if (!nutrition) return null
  return (
    <span className="nutrition-info" tabIndex={0} aria-label="výživové hodnoty">
      <span className="nutrition-symbol" aria-hidden="true">i</span>
      <div className="nutrition-popup">
        <table className="nutrition-table">
          <caption>{nutrition.per ? `výživové hodnoty · ${nutrition.per}` : 'výživové hodnoty'}</caption>
          <tbody>
            <tr><th>energie</th><td>{nutrition.energy}</td></tr>
            {nutrition.rows.map((row) => (
              <Fragment key={row.label}>
                <tr><th>{row.label}</th><td>{row.amount}</td></tr>
                {row.sub && <tr className="sub"><th>{row.sub.label}</th><td>{row.sub.amount}</td></tr>}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </span>
  )
}

// The item's text. Its nutrition line is not shown as text: only the symbol is, right after the names.
function ItemText({ text }: { text: string }) {
  const line = text.match(/^\*\*výživové hodnoty[^\n]*\n?/m)
  if (!line || line.index === undefined || !parseNutrition(line[0].trim())) return <Markdown>{text}</Markdown>
  const rest = text.slice(0, line.index) + text.slice(line.index + line[0].length)
  const head = rest.match(/^#[^\n]*\n\n(?!\*\*)[^\n]+/)?.[0] ?? rest.match(/^#[^\n]*/)?.[0] ?? ''
  return (
    <>
      <Markdown>{head}</Markdown>
      <Nutrition line={line[0].trim()} />
      <Markdown>{rest.slice(head.length)}</Markdown>
    </>
  )
}

function Entry({ catalogue, item }: { catalogue: CatalogueData, item?: Item }) {
  if (!item) return <p className="empty-note">nothing here yet</p>
  const [, withoutWeight] = takeFact(item.text, 'hmotnost')
  const [price, text] = takeFact(withoutWeight, 'cena')
  return (
    <div className="catalogue-entry">
      <Carousel key={`${catalogue.id}/${item.id}`} name={item.name} pictures={item.pictures} />
      <div className="catalogue-text">
        {price && (
          <div className="item-facts">
            {price && <p className="price-tag-wrap"><span className="price-tag">{price}</span></p>}
          </div>
        )}
        <article className="markdown-doc"><ItemText text={text} /></article>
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
      <Alphabet catalogue={catalogue} current={chapter ? undefined : item?.letter} item={chapter ? undefined : item} />
      {chapter ? <ChapterText chapter={chapter} /> : <Entry catalogue={catalogue} item={item} />}
    </>
  )
}

export default Catalogue
