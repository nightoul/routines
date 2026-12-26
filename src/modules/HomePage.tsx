import ReactiveGrid from '../components/ReactiveGrid'
import LanguagePicker from '../components/LanguagePicker'

function HomePage() {
  return (
    <div className="site home-page">
      <ReactiveGrid />
      <header><a className="brand" href="#top">routines</a><p>sept 22 / 2026</p><LanguagePicker /></header>
      <main id="top">
        <h1>routines<span className="title-dot">.</span></h1>
        <nav className="free-links" aria-label="Modules">
          <a href="#food">01 / food</a><a href="#sheets">08 / sheets</a><a href="#commands">02 / commands</a><a href="#gear">04 / gear</a><a href="#youlean-workflows">03 / youlean workflows</a><a href="#mac-setup">05 / Mac setup</a><a href="#etc-hosts">06 / etc / hosts</a><a href="#tabs">07 / tabs</a>
        </nav>
      </main>
      <footer><span>move your cursor</span></footer>
    </div>
  )
}

export default HomePage
