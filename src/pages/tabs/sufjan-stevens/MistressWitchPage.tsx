import TabPage from '../TabPage'

const chords = `
chords: C, F, Am, G
`.trim()

function MistressWitchPage() {
  return (
    <TabPage id="sufjan-stevens/mistress-witch">
      <pre className="tab-sheet">{chords}</pre>
    </TabPage>
  )
}

export default MistressWitchPage
