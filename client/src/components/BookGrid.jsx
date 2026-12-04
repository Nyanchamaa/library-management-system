import { useEffect, useState } from 'react';
import { getBooks } from '../services/api.js';
import BookCard from './BookCard.jsx';

function SkeletonCard() {
  return <div className="skeleton-card" aria-hidden="true"><div className="skeleton-cover shimmer" /><div className="skeleton-line shimmer" /><div className="skeleton-line short shimmer" /><div className="skeleton-line tiny shimmer" /></div>;
}

export default function BookGrid({ genreId, search, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadBooks() {
      setLoading(true);
      setError('');
      try {
        const result = await getBooks({ genreId, search });
        if (!controller.signal.aborted) {
          const list = Array.isArray(result) ? result : result.data;
          setBooks(Array.isArray(list) ? list : []);
        }
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message || 'Something went wrong while loading books.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadBooks();
    return () => controller.abort();
  }, [genreId, search, reload]);

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'author') return (a.author || '').localeCompare(b.author || '');
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    return 0;
  });

  if (loading) return <section className="book-grid" aria-label="Loading books">{Array.from({ length: 8 }, (_, index) => <SkeletonCard key={index} />)}</section>;
  if (error) return <div className="message-panel error-panel"><span className="message-icon">!</span><h2>We couldn't load the catalogue</h2><p>{error}</p><button className="primary-button" onClick={() => setReload((n) => n + 1)}>Try again</button></div>;
  if (!sortedBooks.length) return <div className="message-panel"><span className="message-icon">⌕</span><h2>No books found</h2><p>Try another search or choose a different genre.</p></div>;

  return <section className="book-grid" aria-label="Book catalogue">{sortedBooks.map((book) => <BookCard key={book.id} book={book} />)}</section>;
}
