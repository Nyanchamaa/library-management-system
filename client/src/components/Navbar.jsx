import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const token = localStorage.getItem('access_token');

  function logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('currentUser');
    navigate('/login');
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Open Shelf home">
          <span className="brand-mark">OS</span><span>open<span className="brand-light">shelf</span></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Catalogue</Link>
          <Link to="/space-booking">Book a space</Link>
          <Link to="/reading-list">Reading list ({readingList.length})</Link>
          {token ? <button className="nav-button" onClick={logout}>Log out</button> : <><Link to="/login">Log in</Link><Link to="/register">Register</Link></>}
        </nav>
      </div>
    </header>
  );
}
