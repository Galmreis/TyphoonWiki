import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { gamesData } from '../data/mockData';

function CharacterPage() {
 
  const { gameId, characterId } = useParams();
  
  const game = gamesData.find((g) => g.id === gameId);
  const character = game?.characters.find((c) => c.id === characterId);

  if (!character) {
    return (
      <Layout>
        <div className="main-content">
          <h1>Personagem não encontrado!</h1>
          <Link to={`/${gameId}`}>Voltar</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="main-content">
        <p style={{ marginBottom: '1rem' }}>
          <Link to="/">Home</Link> &gt;{' '}
          <Link to={`/${gameId}`}>{game.name}</Link> &gt;{' '}
          {character.name}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
          {character.portraitUrl && (
            <img 
              src={character.portraitUrl} 
              alt={`Retrato de ${character.name}`} 
              style={{ width: '150px', height: '150px', borderRadius: '8px', objectFit: 'cover' }} 
            />
          )}
          <h1>{character.name}</h1>
        </div>
        
        <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
          <h2>Frame Data (Exemplo)</h2>
          <p>Aqui no futuro teremos tabelas detalhadas de movimentos, startups, ativos e recovery, exatamente como no Dustloop.</p>
          <table border="1" cellPadding="8" style={{ marginTop: '1rem', borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr>
                <th>Movimento</th>
                <th>Startup</th>
                <th>Active</th>
                <th>Recovery</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>5P (Soco rápido)</td>
                <td>4</td>
                <td>2</td>
                <td>6</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

export default CharacterPage;