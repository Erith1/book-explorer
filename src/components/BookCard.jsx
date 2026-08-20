export default function BookCard({ book, onSelect }) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null;

  return (
    <div className="book-card" onClick={() => onSelect(book)}>
      {coverUrl ? (
        <img src={coverUrl} alt={book.title} />
      ) : (
        <div className="no-cover">No cover</div>
      )}
      <h3>{book.title}</h3>
      <p>{book.author_name?.join(', ') || 'Unknown author'}</p>
      <p>{book.first_publish_year || 'N/A'}</p>
    </div>
  );
}