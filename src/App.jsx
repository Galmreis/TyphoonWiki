import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GamePage from './pages/GamePage';
import CharacterPage from './pages/CharacterPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:gameId" element={<GamePage />} />
        <Route path="/:gameId/:characterId" element={<CharacterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;