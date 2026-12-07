
function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <p className="section-label">LET'S CONNECT</p>
        <h2>
          Get In <span>Touch</span>
        </h2>
        <p>
          Have an opportunity, idea, or just want to connect?
        </p>
      </div>

      <div className="contact-card">
        <div className="contact-intro">
          <h3>I'd love to hear from you!</h3>
          <p>
            I'm always open to connecting with people, discussing
            technology, exploring opportunities, and learning new things.
          </p>

          <a
            href="mailto:pavaniramisetty976@gmail.com"
            className="primary-button"
          >
            Send Me an Email <span>↗</span>
          </a>
        </div>

        <div className="contact-details">
          <div className="contact-detail">
            <div className="contact-detail-icon">⌖</div>
            <div>
              <span>Location</span>
              <strong>Addanki, Andhra Pradesh, India</strong>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">⌘</div>
            <div>
              <span>GitHub</span>
              <a
                href="https://github.com/Ramisetty-Pavani"
                target="_blank"
                rel="noreferrer"
              >
                github.com/Ramisetty-Pavani ↗
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-detail-icon">in</div>
            <div>
              <span>LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/pavani-ramisetty/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/pavani-ramisetty ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
