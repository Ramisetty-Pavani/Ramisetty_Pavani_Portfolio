
function Navbar({ theme, setTheme }) {
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Experience', '#experience'],
    ['Blogs', '#blogs'],
    ['Contact', '#contact'],
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        Pavani<span>.</span>
      </a>

      <div className="nav-links">
        {links.map(([name, link]) => (
          <a key={name} href={link}>
            {name}
          </a>
        ))}
      </div>

      <div className="nav-actions">
        <button
          className="theme-button"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label="Toggle light and dark mode"
          title="Change theme"
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
