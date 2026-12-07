
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-label">
          <span className="hero-label-dot"></span>
          HELLO, WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm
          <br />
          <span>Pavani Ramisetty</span>
        </h1>

        <h2>Computer Science Undergraduate</h2>

        <p className="hero-description">
          Exploring technology, developing practical applications,
          and continuously learning to turn ideas into meaningful
          solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="#contact" className="secondary-button">
            Get In Touch
          </a>
        </div>

        <div className="hero-location">
          <span className="location-icon">⌖</span>
          <span>
            Kunkupadu, Addanki Mandal, Prakasam District,
            Andhra Pradesh, India
          </span>
        </div>
      </div>

      <div className="hero-decoration">
        <div className="hero-orbit orbit-one"></div>
        <div className="hero-orbit orbit-two"></div>

        <div className="hero-circle">
          <div className="hero-circle-inner">
            <span>PR</span>
            <small>PORTFOLIO</small>
          </div>
        </div>

        <div className="floating-tag tag-one">
          <span className="tag-dot"></span>
          Full-Stack Development
        </div>

        <div className="floating-tag tag-two">
          <span className="tag-dot"></span>
          Artificial Intelligence
        </div>
      </div>
    </section>
  );
}

export default Hero;
