import TabPage from '../TabPage'
import TabSheet from '../TabSheet'

const tab = `
E |------------|------------|------------|------------|
C |------------|----------0-|------------|----------0-|
G |----------0-|------------|----------0-|------------|
D |----2-------|----3-------|----0-------|----3-------|
C |-------0----|-------0----|-------0----|-------0----|
E |-3----------|-5----------|-7----------|-5----------|
`

function FragilePage() {
  return (
    <TabPage id="sun-kil-moon/fragile">
      <TabSheet>{tab}</TabSheet>
    </TabPage>
  )
}

export default FragilePage
