import { useCallback, useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';
import { getGenres } from '../services/api.js';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');
  const handleSearch = useCallback((value) => setSearch(value), []);

  useEffect(() => {
    let active = true;
    getGenres()
      .then((result) => { if (active) setGenres(Array.isArray(result) ? result : []); })
      .catch((error) => { if (active) setGenreError(error.message); });
    return () => { active = false; };
  }, []);

  return (
    <div className="page-container">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><span /> THE LIBRARY, REIMAGINED</span>
          <h1>Find a story<br />worth <em>staying</em> for.</h1>
          <p>Explore the shelves, follow your curiosity, and find the book you didn't know you needed.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-circle circle-one" /><div className="art-circle circle-two" />
          <div className="art-book book-one"><span>THE ART<br />OF READING</span></div>
          <div className="art-book book-two"><span>NEW<br />CHAPTERS</span></div>
          <div className="art-book book-three"><span>WILD<br />IDEAS</span></div>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span>
        </div>
      </section>

      <section className="catalogue-section">
        <div className="section-heading">
          <div><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Explore the collection</h2></div>
          <span className="section-note">Good books. Great discoveries.</span>
        </div>
        <div className="catalogue-toolbar">
          <SearchBar onSearch={handleSearch} />
          <div className="toolbar-controls">
            <label className="select-wrap"><span className="sr-only">Filter by genre</span>
              <select value={genreId} onChange={(event) => setGenreId(event.target.value)}>
                <option value="">All genres</option>
                {genres.map((genre) => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
              </select>
            </label>
            <label className="select-wrap sort-select"><span className="sr-only">Sort books</span>
              <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="">Sort: Featured</option><option value="title">Title A–Z</option><option value="author">Author A–Z</option>
              </select>
            </label>
          </div>
        </div>
        {genreError && <p className="inline-warning">Genre filters are unavailable: {genreError}</p>}
        <div className="results-caption">{search ? <>Search results for <strong>“{search}”</strong></> : genreId ? 'Books in the selected genre' : 'A selection from our shelves'}</div>
        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </section>
    </div>
  );
}
