import { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import BookModal from './components/BookModal';
import LoadingSpinner from './components/LoadingSpinner';
import { useBookSearch } from './hooks/useBookSearch';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const { books, status } = useBookSearch(query);

  return (
    <div className="app">
      <h1>Book Explorer</h1>

      <SearchBar query={query} onQueryChange={setQuery} />

      {status === 'loading' && <LoadingSpinner />}
      {status === 'error' && <p>Something went wrong. Try again.</p>}
      {status === 'success' && books.length === 0 && <p>No books found.</p>}
      {status === 'success' && books.length > 0 && (
        <BookList books={books} onSelect={setSelectedBook} />
      )}

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}

export default App;