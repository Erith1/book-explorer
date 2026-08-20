import { useState, useEffect } from 'react';

export function useBookSearch(query) {
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      setStatus('idle');
      return;
    }

    const controller = new AbortController();
    setStatus('loading');

    const timeoutId = setTimeout(() => {
      fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,cover_i,first_publish_year,edition_count,subject`, {
        signal: controller.signal
      })
        .then(res => {
          if (!res.ok) throw new Error('Network response failed');
          return res.json();
        })
        .then(data => {
          setBooks(data.docs || []);
          setStatus('success');
        })
        .catch(err => {
          if (err.name !== 'AbortError') {
            setStatus('error');
          }
        });
    }, 500); // debounce

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [query]);

  return { books, status };
}