import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBook } from '../services/api.js';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookDetail() {
  const { id } = useParams();
  const { readingList, addBook, removeBook } = useReadingList();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getBook(id)
      .then((result) => { if (!controller.signal.aborted) setBook(result); })
      .catch((err) => { if (!controller.signal.aborted) setError(err.message || 'Unable to load this book.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="detail-container"><div className="detail-skeleton shimmer" /><p className="loading-copy">Loading book details…</p></div>;
  if (error) return <div className="detail-container"><div className="message-panel error-panel"><h2>Book unavailable</h2><p>{error}</p><Link className="text-link" to="/">Back to catalogue</Link></div></div>;
  if (!book) return null;
  const isSaved = readingList.some((item) => String(item.id) === String(book.id));

  return (
    <div className="detail-container">
      <Link className="back-link" to="/">← Back to catalogue</Link>
      <article className="detail-layout">
        <div className="detail-cover" aria-hidden="true"><span className="detail-cover-mark">OS</span><span className="detail-cover-title">{book.title}</span><span className="detail-cover-author">{book.author}</span></div>
        <div className="detail-content">
          <span className="eyebrow">BOOK DETAILS</span>
          <span className="genre-label detail-genre">{book.genre?.name || 'Uncategorised'}</span>
          <h1>{book.title}</h1>
          <p className="detail-byline">Written by <strong>{book.author}</strong></p>
          <button className="primary-button" onClick={() => isSaved ? removeBook(book.id) : addBook({ id: book.id, title: book.title, author: book.author })}>{isSaved ? 'Remove from reading list' : 'Add to reading list'}</button>
          <div className="detail-rule" />
          <h2>About this book</h2>
          <p className="description">{book.description || 'No description has been added for this book yet.'}</p>
          <dl className="book-metadata">
            {book.published != null && <div><dt>Published</dt><dd>{book.published}</dd></div>}
            {book.isbn && <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>}
            <div><dt>Genre</dt><dd>{book.genre?.name || 'Not specified'}</dd></div>
            <div><dt>Available copies</dt><dd>{book.totalCopies ?? 0}</dd></div>
          </dl>
        </div>
      </article>
    </div>
  );
}
