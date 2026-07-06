import { Link } from 'react-router-dom';

function Sidebar({ characters, gameId }) {
  return (
    <aside className="sidebar">
      <h3>Personagens</h3>
      <ul>
        {characters.map((char) => (
          <li key={char.id}>
            <Link to={`/${gameId}/${char.id}`}>
              {char.name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;