// Table filters: a dropdown with a plain-text "reset ×" shown only while something is chosen.
// Used by the tabs & sheets and gear tables, with useFilter for the chosen value.

type ChooserProps = { label: string, all: string, options: string[], value: string, onChoose: (value: string) => void }

function Chooser({ label, all, options, value, onChoose }: ChooserProps) {
  return (
    <div className="chooser">
      {value && <button type="button" className="chooser-reset" aria-label={`Show ${all}`} onClick={() => onChoose('')}>reset ×</button>}
      <select className="filter-select" aria-label={label} value={value} onChange={(event) => onChoose(event.target.value)}>
        <option value="">{all}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  )
}

export default Chooser
