function SkillCard({ name, level }) {
  return (
    <div className="skill-card">
      <div className="skill-top">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <progress value={level} max="100"></progress>
    </div>
  );
}

export default function Skills({ skills }) {
  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <SkillCard key={skill.id} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
}
