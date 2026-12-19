export default function Hero({ name, title = "Frontend Developer", intro }) {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <h1>{name}</h1>
        <h2>{title}</h2>
        <p>{intro}</p>
        <a className="btn" href="#contact">
          Hire Me
        </a>
      </div>
      <div className="profile-img" aria-label={name}>
        HM
      </div>
    </section>
  );
}
