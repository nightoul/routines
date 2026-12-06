import Chooser from '../components/Chooser'
import { useFilter } from '../components/useFilter'
import Page from '../components/Page'
import { pedalHref, pedals, type Pedal } from './gear/pedals'

const yesNo = (value: boolean) => (value ? 'yes' : 'no')
const twoDigits = (count: number) => String(count).padStart(2, '0')

type Column = { id: string, label: string, value: (pedal: Pedal) => string | undefined, filter?: boolean }

// The gear table's columns. Those with a filter get a dropdown of their values above them.
const columns: Column[] = [
  { id: 'number', label: '#', value: (pedal) => twoDigits(pedals.indexOf(pedal) + 1) },
  { id: 'name', label: 'name', value: (pedal) => pedal.name },
  { id: 'type', label: 'type', value: (pedal) => pedal.type, filter: true },
  { id: 'ad', label: 'a/d', value: (pedal) => pedal.ad, filter: true },
  { id: 'volts', label: 'volts', value: (pedal) => pedal.volts, filter: true },
  { id: 'current', label: 'current', value: (pedal) => pedal.current },
  { id: 'polarity', label: 'polarity', value: (pedal) => pedal.polarity, filter: true },
  { id: 'bypass', label: 'bypass', value: (pedal) => pedal.bypass, filter: true },
  { id: 'presets', label: 'presets', value: (pedal) => yesNo(pedal.presets), filter: true },
  { id: 'midi', label: 'midi', value: (pedal) => yesNo(pedal.midi), filter: true },
]

const optionsOf = (column: Column) =>
  [...new Set(pedals.flatMap((pedal) => column.value(pedal) ?? []))].sort()

// One column's filter: its dropdown, and what it lets through.
function useColumnFilter(column: Column) {
  const options = optionsOf(column)
  const [value, setValue] = useFilter(`gear-${column.id}`, options)
  const cell = column.filter
    ? <Chooser label={`Filter by ${column.label}`} all="all" options={options} value={value} onChoose={setValue} />
    : null
  const keeps = (pedal: Pedal) => value === '' || column.value(pedal) === value
  return { cell, keeps }
}

function GearPage() {
  // the columns never change, so the hooks are always called in the same order
  const filters = columns.map(useColumnFilter)
  const shown = pedals.filter((pedal) => filters.every((filter) => filter.keeps(pedal)))

  return (
    <Page className="table-page" mainClassName="table-content" footer={`gear / 08 · ${twoDigits(pedals.length)} pedals`}>
      <div className="data-table-wrap">
        <table className="data-table gear-table">
          <thead>
            <tr className="filter-row">
              {columns.map((column, index) => <td key={column.id}>{filters[index].cell}</td>)}
            </tr>
            <tr>{columns.map((column) => <th key={column.id}>{column.label}</th>)}</tr>
          </thead>
          <tbody>
            {shown.map((pedal) => (
              <tr key={pedal.id}>
                {columns.map((column) => (
                  <td key={column.id}>{column.id === 'name' ? <a href={pedalHref(pedal)}>{pedal.name}</a> : column.value(pedal) ?? '—'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="empty-note">no pedals match these filters</p>}
      </div>
    </Page>
  )
}

export default GearPage
