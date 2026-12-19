export default function Footer({ name = "Hassaan Mahmood", socials }) {
  return (
    <footer className="footer">
      <p>© 2026 {name}. All rights reserved.</p>
      <div className="socials">
        {socials.map((social) => (
          <a key={social.id} href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
