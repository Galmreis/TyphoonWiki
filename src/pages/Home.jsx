import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { gamesData } from '../data/mockData';

function Home() {
  return (
    <Layout>
      <div className="main-content">
        <h1>Bem-vindo à Typhoon Wiki!</h1>
        <p>Hub de informações brasileiro de jogos de luta diversos. Ainda em desenvolvimento! Contribua com o projeto aqui: <a href="https://github.com/typhoon-dev/typhoon-wiki">GitHub</a>.</p>
        
        <div className="games-grid" style={{ marginTop: '2rem' }}>
          {gamesData.map((game) => (
            <Link to={`/${game.id}`} key={game.id} className="game-card">
              {game.logoUrl && (
                <img 
                  src={game.logoUrl} 
                  alt={`Logo do ${game.name}`} 
                  className="game-logo"
                />
              )}
              <h2>{game.name}</h2>

            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Home;