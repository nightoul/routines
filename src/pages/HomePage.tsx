import ReactiveGrid from '../components/ReactiveGrid'

function HomePage() {
  return (
    <div className="site home-page">
      <ReactiveGrid />
      <header><a className="brand" href="#top">routines</a><p>sept 22 / 2026</p></header>
      <main id="top">
        <h1>routines<span className="title-dot">.</span></h1>
        <div className="intro-bottom"><p>A growing archive of routines worth writing down once.</p></div>
        <nav className="free-links" aria-label="Collections">
          <a href="#recipes">01 / recipes</a><a href="#gear">08 / gear</a><a href="#yt-dlp-ffmpeg">02 / yt-dlp &amp; ffmpeg</a><a href="#qpdf">04 / qpdf</a><a href="#whisper">03 / whisper</a><a href="#mac-setup">05 / Mac setup</a><a href="#etc-hosts">06 / etc / hosts</a><a href="#tabs">07 / tabs &amp; sheets</a>
        </nav>
      </main>
      <footer><span>move your cursor</span><span>routines / 01—08</span></footer>
    </div>
  )
}

export default HomePage
