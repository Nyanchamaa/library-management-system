import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();
  return <div className="page-container simple-page">
    <div className="section-heading"><div><span className="eyebrow">YOUR SAVED BOOKS</span><h2>Reading list</h2></div>{readingList.length > 0 && <button className="secondary-button" onClick={clearList}>Clear list</button>}</div>
    {readingList.length === 0 ? <div className="message-panel"><h2>Your list is waiting for a story</h2><p>Add books from their detail pages and they will appear here.</p><Link className="text-link" to="/">Explore the catalogue</Link></div> : <div className="saved-book-list">{readingList.map((book) => <article className="saved-book" key={book.id}><div><Link to={`/books/${book.id}`}><strong>{book.title}</strong></Link><p>{book.author}</p></div><button className="secondary-button" onClick={() => removeBook(book.id)}>Remove</button></article>)}</div>}
  </div>;
}
