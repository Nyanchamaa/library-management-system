import { useEffect, useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    const timeoutId = setTimeout(() => onSearch(value), 350);
    return () => clearTimeout(timeoutId);
  }, [value, onSearch]);

  return (
    <label className="search-box">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by book title or author..."
        aria-label="Search books by title or author"
      />
      {value && <button className="clear-search" type="button" onClick={() => setValue('')} aria-label="Clear search">×</button>}
    </label>
  );
}
