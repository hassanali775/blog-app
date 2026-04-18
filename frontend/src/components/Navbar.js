import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">✍️ DevBlog</Link>
        <Link to="/create" className="navbar-cta">+ New Post</Link>
      </div>
    </nav>
  );
}

export default Navbar;
