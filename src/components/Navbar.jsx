import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Typhoon Wiki</Link>
    </nav>
  );
}

export default Navbar;