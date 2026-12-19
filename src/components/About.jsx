export default function About({ bio, education, experience }) {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>{bio}</p>

      <h3>Education</h3>
      <ul>
        {education.map((item) => (
          <li key={item.id}>
            <strong>{item.degree}</strong> — {item.school} ({item.years})
          </li>
        ))}
      </ul>

      <h3>Experience</h3>
      <ul>
        {experience.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
    </section>
  );
}
