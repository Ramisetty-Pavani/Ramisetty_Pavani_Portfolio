
const projects = [
  {
    number: '01',
    title: 'Smart Event Planning Platform',
    category: 'Full-Stack Development',
    description:
      'A platform for managing events and coordinating resources, venues, vendors, attendees, sponsors, budgets, and approvals.',
    technologies: ['React', 'Python', 'Django', 'REST APIs', 'SQLite'],
    image: `${import.meta.env.BASE_URL}images/projects/smart-event.png`,
    github:
      'https://github.com/Ramisetty-Pavani/Smart_Event_Planning_Platform_with_Resource_Coordination_System',
    demo: 'https://smart-event-frontend-tkua.onrender.com/',
  },
  {
    number: '02',
    title: 'Kishan Dost',
    category: 'Full-Stack Development',
    description:
      'A farmer marketplace application connecting farmers and customers through dedicated interfaces and backend services.',
    technologies: [
      'HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'
    ],
    image: `${import.meta.env.BASE_URL}images/projects/kishan-dost.jpg`,
    github:
      'https://github.com/Ramisetty-Pavani/kishandost-both-frontend-and-backend',
  },
  {
    number: '03',
    title: 'Local RAG',
    category: 'Generative AI',
    description:
      'A learning project exploring document question answering using locally stored documents and a language model.',
    technologies: ['Python', 'Ollama', 'Llama 3.2', 'NumPy', 'Requests'],
    image: `${import.meta.env.BASE_URL}images/projects/local-rag.png`,
    github: 'https://github.com/Ramisetty-Pavani/RAG_LEARNING',
  },
  {
    number: '04',
    title: 'Web Scraping',
    category: 'Learning Project',
    description:
      'A beginner-level project exploring how information can be collected from web pages using scraping techniques.',
    technologies: ['Python'],
    image: `${import.meta.env.BASE_URL}images/projects/web-scraping.jpg`,
    github: 'https://github.com/Ramisetty-Pavani/web_scraping',
  },
];

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p className="section-label">SOME THINGS I'VE BUILT</p>
        <h2>
          My <span>Projects</span>
        </h2>
        <p>A selection of projects I've worked on and explored.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.title} project preview`}
                onError={(event) => {
                  console.error('Image failed to load:', project.image);
                  event.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <div className="project-content">
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="skill-tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  GitHub ↗
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link project-demo-link"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
