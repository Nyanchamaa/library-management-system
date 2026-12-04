import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './pages/BookDetail.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Open Shelf home">
            <span className="brand-mark">OS</span>
            <span>open<span className="brand-light">shelf</span></span>
          </Link>
          <span className="header-note">A little room for big ideas.</span>
        </div>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<div className="message-panel"><h1>Page not found</h1><Link className="text-link" to="/">Return to the catalogue</Link></div>} />
        </Routes>
      </main>
      <footer className="site-footer">Open Shelf <span>·</span> Discover your next favourite book</footer>
    </div>
  );
}
