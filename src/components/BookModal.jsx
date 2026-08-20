export default function BookModal({ book, onClose }) {
  if (!book) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>Close</button>
        <h2>{book.title}</h2>
        <p><strong>Subjects:</strong> {book.subject?.slice(0, 8).join(', ') || 'N/A'}</p>
        <p><strong>Editions:</strong> {book.edition_count ?? 'N/A'}</p>
      </div>
    </div>
  );
}