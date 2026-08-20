import { useState } from 'react';
import Header from './components/Header';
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
    <div className="page">
      <Header />

      <main className="app">
        <section className="search-panel">
          <h2>Find your next book</h2>
          <SearchBar query={query} onQueryChange={setQuery} />
        </section>

        <section className="results-panel">
          {status === 'loading' && <LoadingSpinner />}
          {status === 'error' && (
            <p className="status-message">Something went wrong. Try again.</p>
          )}
          {status === 'success' && books.length === 0 && (
            <p className="status-message">No books found.</p>
          )}
          {status === 'success' && books.length > 0 && (
            <BookList books={books} onSelect={setSelectedBook} />
          )}
        </section>
      </main>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}

export default App;