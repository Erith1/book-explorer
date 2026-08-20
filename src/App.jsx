import { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import BookList from './components/BookList';
import BookModal from './components/BookModal';
import LoadingSpinner from './components/LoadingSpinner';
import { useBookSearch } from './hooks/useBookSearch';
import './App.css';

function getTopCategories(books, limit = 15) {
  const counts = {};
  books.forEach((book) => {
    (book.subject || []).forEach((subject) => {
      counts[subject] = (counts[subject] || 0) + 1;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([subject]) => subject);
}

function App() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBook, setSelectedBook] = useState(null);
  const { books, status } = useBookSearch(query);

  function handleQueryChange(newQuery) {
    setQuery(newQuery);
    setSelectedCategory('all'); // reset filter on a new search
  }

  const categories = getTopCategories(books);
  const filteredBooks =
    selectedCategory === 'all'
      ? books
      : books.filter((book) => book.subject?.includes(selectedCategory));

  return (
    <div className="page">
      <Header />

      <main className="app">
        <section className="search-panel">
          <h2>Find your next book</h2>
          <SearchBar query={query} onQueryChange={handleQueryChange} />

          {status === 'success' && categories.length > 0 && (
            <div className="filter-row">
              <label htmlFor="category-select">Filter by category:</label>
              <CategoryFilter
                categories={categories}
                selected={selectedCategory}
                onChange={setSelectedCategory}
              />
            </div>
          )}
        </section>

        <section className="results-panel">
          {status === 'loading' && <LoadingSpinner />}
          {status === 'error' && (
            <p className="status-message">Something went wrong. Try again.</p>
          )}
          {status === 'success' && books.length === 0 && (
            <p className="status-message">No books found.</p>
          )}
          {status === 'success' && books.length > 0 && filteredBooks.length === 0 && (
            <p className="status-message">No books match this category.</p>
          )}
          {status === 'success' && filteredBooks.length > 0 && (
            <BookList books={filteredBooks} onSelect={setSelectedBook} />
          )}
        </section>
      </main>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </div>
  );
}

export default App;