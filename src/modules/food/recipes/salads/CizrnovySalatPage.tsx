import RecipePage from '../RecipePage'

function CizrnovySalatPage() {
  return (
    <RecipePage category="saláty" name="cizrnový salát">
      <div className="recipe-grid">
        <article className="recipe-card">
          <h2>suroviny</h2>
          <ul>
            <li>½ sklenice cizrny</li>
            <li>½ balení rajčat</li>
            <li>½ okurky</li>
            <li>1 sáček mozzarelly</li>
            <li>extra panenský olivový olej</li>
            <li>balsamico</li>
            <li>čerstvě mletý pepř</li>
            <li>trochu soli</li>
          </ul>
        </article>
        <article className="recipe-card">
          <h2>příprava (10 minut)</h2>
          <ol>
            <li><strong>Cizrna:</strong> Pokud máš konzervovanou, slij ji, propláchni studenou vodou a nech okapat.</li>
            <li><strong>Rajčata:</strong> Nakrájej na menší kousky.</li>
            <li><strong>Okurka:</strong> Nakrájej na kostky.</li>
            <li><strong>Mozzarella:</strong> Natrhej nebo nakrájej na menší kousky.</li>
            <li>Všechno dej do mísy a lehce promíchej.</li>
            <li><strong>Zálivka:</strong> Olej, balsamico, pepř a sůl vmíchej až nakonec.</li>
          </ol>
        </article>
      </div>
    </RecipePage>
  )
}

export default CizrnovySalatPage
