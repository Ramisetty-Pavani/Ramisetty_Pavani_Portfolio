
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          Pavani<span>.</span>
        </a>

        <p className="footer-description">
          Learning, building, and growing one project at a time.
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/Ramisetty-Pavani"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/pavani-ramisetty/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="#contact">Contact</a>
        </div>

        <div className="footer-divider"></div>

        <p className="copyright">
          © {new Date().getFullYear()} Pavani Ramisetty. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
