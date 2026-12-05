import TabPage from '../TabPage'
import TabSheet from '../TabSheet'

const chords = `
verses: 3x3030, x03030, 2x3030; 0x3030

chorus: 0xx210, 2xx210, 0xx210, x0x210
`

function SleepPage() {
  return (
    <TabPage id="the-notwist/sleep">
      <TabSheet>{chords}</TabSheet>
    </TabPage>
  )
}

export default SleepPage
