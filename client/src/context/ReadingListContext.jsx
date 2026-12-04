import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const STORAGE_KEY = 'openShelfReadingList';
const ReadingListContext = createContext(null);

function loadInitialList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (!action.payload || state.some((book) => String(book.id) === String(action.payload.id))) return state;
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((book) => String(book.id) !== String(action.payload));
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, undefined, loadInitialList);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      // The app remains usable if browser storage is unavailable.
    }
  }, [readingList]);

  const value = useMemo(() => ({
    readingList,
    addBook: (book) => dispatch({ type: 'ADD_BOOK', payload: book }),
    removeBook: (id) => dispatch({ type: 'REMOVE_BOOK', payload: id }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
  }), [readingList]);

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>;
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) throw new Error('useReadingList must be used inside ReadingListProvider');
  return context;
}
