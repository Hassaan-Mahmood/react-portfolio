export default function Header({ name = "Hassaan Mahmood", links, dark, onToggle }) {
  return (
    <header className="header">
      <a className="logo" href="#home">
        {name}
      </a>
      <nav className="nav">
        {links.map((link) => (
          <a key={link.id} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <button className="toggle-btn" onClick={onToggle}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
