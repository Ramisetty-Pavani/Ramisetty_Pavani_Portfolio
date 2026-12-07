
function Experience() {
  const technologies = [
    'React',
    'Python',
    'Django',
    'REST APIs',
    'SQLite',
  ];

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section id="experience" className="section experience-section">
      <div className="section-heading">
        <p className="section-label">MY LEARNING JOURNEY</p>
        <h2>
          Experience & <span>Certifications</span>
        </h2>
        <p>
          Learning through projects, internships, and practical experience.
        </p>
      </div>

      <div className="experience-card">
        <div className="experience-header">
          <div className="experience-company">
            <div className="experience-logo">
              <img
                src={`${baseUrl}images/infosys_image.png`}
                alt="Infosys"
              />
            </div>

            <div>
              <span className="experience-label">VIRTUAL INTERNSHIP</span>
              <h3>Infosys Springboard Virtual Internship 7.0</h3>
              <p className="experience-organization">
                Infosys Springboard
              </p>
            </div>
          </div>

          <div className="experience-date">
            August 2026 – October 2026
          </div>
        </div>

        <div className="experience-divider"></div>

        <div className="experience-details">
          <h4>About the Experience</h4>
          <p>
            Worked on the Smart Event Planning Platform with Resource
            Coordination System as part of the virtual internship.
            Developed frontend and backend functionality and explored
            API integration, database operations, and application testing.
          </p>
        </div>

        <div className="experience-technologies">
          <h4>Technologies Used</h4>
          <div className="experience-tags">
            {technologies.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="experience-certificate">
          <div className="certificate-icon">✦</div>

          <div className="certificate-text">
            <h4>Internship Certificate</h4>
            <p>View my Infosys Springboard internship certificate.</p>
          </div>

          <a
            href={`${baseUrl}certificates/Ramisetty_Pavani_Infosys_Internship_Certificate.pdf`}
            target="_blank"
            rel="noreferrer"
            className="certificate-link"
          >
            View Certificate ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Experience;
