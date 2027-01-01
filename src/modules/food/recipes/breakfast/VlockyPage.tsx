import RecipePage from '../RecipePage'

function VlockyPage() {
  return (
    <RecipePage category="snídaně" name="vločky">
      <article className="recipe-paper">
        <h2>postup</h2>
        <ol>
          <li>V hrnci ohřej <strong>250 ml</strong> mléka nebo vody.</li>
          <li>Přidej <strong>50 g</strong> vloček a za stálého míchání vař asi <strong>3–5 minut</strong>, dokud nezhoustnou.</li>
          <li>Přendej do misky a přidej marmeládu nebo jogurt, případně obojí.</li>
          <li>Pokud je k dispozici, dej navrch Nutellu.</li>
        </ol>
      </article>
    </RecipePage>
  )
}

export default VlockyPage
