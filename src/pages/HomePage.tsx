import ReactiveGrid from '../components/ReactiveGrid'

function HomePage() {
  return (
    <div className="site home-page">
      <ReactiveGrid />
      <header><a className="brand" href="#top">routines</a><p>sept 22 / 2026</p></header>
      <main id="top">
        <h1>routines<span className="title-dot">.</span></h1>
        <p className="subtitle">&amp; dictionaries</p>
        <nav className="free-links" aria-label="Collections">
          <a href="#food">01 / food</a><a href="#sheets">08 / sheets</a><a href="#audio-video">02 / audio &amp; video</a><a href="#gear">04 / gear</a><a href="#qpdf">03 / qpdf</a><a href="#mac-setup">05 / Mac setup</a><a href="#etc-hosts">06 / etc / hosts</a><a href="#tabs">07 / tabs</a>
        </nav>
      </main>
      <footer><span>move your cursor</span></footer>
    </div>
  )
}

export default HomePage
