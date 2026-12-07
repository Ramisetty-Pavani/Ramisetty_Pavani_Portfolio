
function Skills() {
  const categories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'Python', 'C'],
    },
    {
      title: 'Computer Science Fundamentals',
      skills: ['OOP', 'DSA', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript','React Basics'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      title: 'Databases',
      skills: ['SQL', 'MongoDB'],
    },
    {
      title: 'AI & Generative AI',
      skills: ['AI Fundamentals', 'Generative AI', 'Prompt Engineering', 'RAG', 'Ollama'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Thunder Client'],
    },
  ];

  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>My <span>Skills</span></h2>
        <p>Technologies and concepts I'm learning and working with.</p>
      </div>

      <div className="skills-grid">
        {categories.map((category) => (
          <div className="skill-card" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
