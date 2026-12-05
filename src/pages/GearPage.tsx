import Chooser from '../components/Chooser'
import { useFilter } from '../components/useFilter'
import Page from '../components/Page'
import { columns, twoDigits, type Column } from './gear/columns'
import { pedalHref, pedals, type Pedal } from './gear/pedals'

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
