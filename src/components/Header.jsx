export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="logo">
          <span className="logo-badge">📖</span>
          <span className="logo-text">
            Book<strong>Explorer</strong>
          </span>
        </div>
        <span className="header-tagline">Powered by Open Library</span>
      </div>
    </header>
  );
}