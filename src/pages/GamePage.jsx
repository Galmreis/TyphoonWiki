import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import { gamesData } from '../data/mockData';

function GamePage() {
 
  const { gameId } = useParams();
  
  const game = gamesData.find((g) => g.id === gameId);

  if (!game) {
    return (
      <Layout>
        <div className="main-content">
          <h1>Jogo não encontrado!</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
        <div className="main-content">
          <h1>{game.name}</h1>
        </div>

      <div className="layout-container">
        <Sidebar characters={game.characters} gameId={game.id} />
        
      </div>
    </Layout>
  );
}

export default GamePage;