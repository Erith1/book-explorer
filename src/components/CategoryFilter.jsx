export default function CategoryFilter({ categories, selected, onChange }) {
  if (categories.length === 0) return null;

  return (
    <select
      className="category-filter"
      value={selected}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="all">All categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}