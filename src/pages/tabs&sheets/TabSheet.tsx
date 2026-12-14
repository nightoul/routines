// One block of a song page: a tab or chords as plain monospace text, with an optional
// lowercase label above it ("intro", "part 1"). Leading and trailing blank lines are dropped,
// so the text can start on the line after the opening backtick.
function TabSheet({ label, children }: { label?: string, children: string }) {
  return (
    <section className="tab-part">
      {label && <p className="tab-section">{label}</p>}
      <pre className="tab-sheet">{children.trim()}</pre>
    </section>
  )
}

export default TabSheet
