import TabPage from '../TabPage'

const chords = `
verses: 3x3030, x03030, 2x3030; 0x3030

chorus: 0xx210, 2xx210, 0xx210, x0x210
`.trim()

function SleepPage() {
  return (
    <TabPage id="the-notwist/sleep">
      <pre className="tab-sheet">{chords}</pre>
    </TabPage>
  )
}

export default SleepPage
