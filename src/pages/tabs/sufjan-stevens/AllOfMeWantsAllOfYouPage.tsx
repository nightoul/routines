import TabPage from '../TabPage'
import TabSheet from '../TabSheet'

const chords = `
chords:
Em, G, A, D
Hm, A, G, A
`

function AllOfMeWantsAllOfYouPage() {
  return (
    <TabPage id="sufjan-stevens/all-of-me-wants-all-of-you">
      <TabSheet>{chords}</TabSheet>
    </TabPage>
  )
}

export default AllOfMeWantsAllOfYouPage
