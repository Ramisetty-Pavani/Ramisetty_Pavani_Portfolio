
import { useState } from 'react';

function About() {
  const [imageError, setImageError] = useState(false);

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>
          About <span>Me</span>
        </h2>
        <p>A little introduction about me and my journey.</p>
      </div>

      <div className="about-container">
        <div className="about-image">
          {!imageError ? (
            <img
              src={`${baseUrl}images/profile.jpeg`}
              alt="Pavani Ramisetty"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="about-image-placeholder">PR</div>
          )}

          <div className="about-image-caption">
            <span>Curious Learner</span>
          </div>
        </div>

        <div className="about-content">
          <p className="about-greeting">Hello there! 👋</p>

          <h3>I'm Pavani Ramisetty</h3>

          <p>
            I'm a Computer Science undergraduate at Vasireddy
            Venkatadri Institute of Technology, currently pursuing
            my B.Tech degree.
          </p>

          <p>
            I'm curious about technology and enjoy exploring how
            different things work. I like building applications,
            experimenting with ideas, and learning through
            hands-on projects.
          </p>

          <p>
            My interests include Full-Stack Development,
            Artificial Intelligence, and Generative AI. I also
            enjoy learning about history and discovering new topics.
          </p>

          <div className="about-info">
            <div className="about-info-item">
              <span>Degree</span>
              <strong>B.Tech CSE</strong>
            </div>

            <div className="about-info-item">
              <span>Institution</span>
              <strong>VVIT</strong>
            </div>

            <div className="about-info-item">
              <span>Graduation</span>
              <strong>2027</strong>
            </div>

            <div className="about-info-item">
              <span>CGPA</span>
              <strong>8.98 / 10</strong>
            </div>
          </div>

          <div className="about-actions">
            <a
              href={`${baseUrl}resume.pdf`}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <span>View Resume ↗</span>
            </a>

            <a
              href={`${baseUrl}resume.pdf`}
              download="Pavani_Ramisetty_Resume.pdf"
              className="secondary-button"
            >
              <span>Download Resume ↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
