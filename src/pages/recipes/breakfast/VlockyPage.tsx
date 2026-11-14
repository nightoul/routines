function VlockyPage() {
  return (
    <div className="site recipe-page compact-page">
      <header><a className="brand" href="#">routines</a></header>
      <main className="recipe-content">
        <section className="recipe-section">
          <a className="recipe-back" href="#recipes">recepty</a>
          <div className="recipe-grid">
            <article className="recipe-card">
              <h2>suroviny</h2>
              <ul>
                <li>250 ml mléka nebo vody</li>
                <li>50 g ovesných vloček (5 polévkových lžic)</li>
                <li>marmeláda nebo jogurt (nebo obojí)</li>
                <li>Nutella navrch, pokud je po ruce</li>
              </ul>
            </article>
            <article className="recipe-card">
              <h2>postup</h2>
              <ol>
                <li>V hrnci ohřej <strong>250 ml</strong> mléka nebo vody.</li>
                <li>Přidej <strong>50 g</strong> vloček a za stálého míchání vař asi <strong>3–5 minut</strong>, dokud nezhoustnou.</li>
                <li>Přendej do misky a přidej marmeládu nebo jogurt, případně obojí.</li>
                <li>Pokud je k dispozici, dej navrch Nutellu.</li>
              </ol>
            </article>
          </div>
        </section>
      </main>
      <footer><span>snídaně / vločky</span></footer>
    </div>
  )
}

export default VlockyPage
