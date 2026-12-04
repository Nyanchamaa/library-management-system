import { Link } from 'react-router-dom';

function initials(title = '') {
  return title.split(/\s+/).filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase() || 'BK';
}

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link className="book-cover" to={`/books/${book.id}`} aria-label={`View ${book.title}`}>
        <span className="cover-decoration" />
        <span className="cover-initials">{initials(book.title)}</span>
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </Link>
      <div className="book-card-info">
        <span className="genre-label">{book.genre?.name || 'Uncategorised'}</span>
        <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
        <p className="book-author">by {book.author}</p>
        <div className="book-card-bottom">
          <span className="availability">{Number(book.totalCopies) > 0 ? `${book.totalCopies} ${Number(book.totalCopies) === 1 ? 'copy' : 'copies'}` : 'No copies listed'}</span>
          <Link className="arrow-link" to={`/books/${book.id}`} aria-label={`Details for ${book.title}`}>↗</Link>
        </div>
      </div>
    </article>
  );
}
