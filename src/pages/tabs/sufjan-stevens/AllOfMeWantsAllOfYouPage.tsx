import TabPage from '../TabPage'

const chords = `
chords:
Em, G, A, D
Hm, A, G, A
`.trim()

function AllOfMeWantsAllOfYouPage() {
  return (
    <TabPage id="sufjan-stevens/all-of-me-wants-all-of-you">
      <pre className="tab-sheet">{chords}</pre>
    </TabPage>
  )
}

export default AllOfMeWantsAllOfYouPage
