
function Blogs() {
  return (
    <section id="blogs" className="section blogs-section">
      <div className="section-heading">
        <p className="section-label">THOUGHTS & LEARNINGS</p>

        <h2>
          My <span>Blogs</span>
        </h2>

        <p>
          Exploring ideas, sharing knowledge, and expressing thoughts
          through writing.
        </p>
      </div>

      <div className="blogs-grid">

        {/* General Blogs */}
        <article className="blog-card general-blog">
          <div className="blog-card-top">
            <div className="blog-icon">✍</div>
            <span className="blog-category">GENERAL WRITING</span>
          </div>

          <h3>General Blogs</h3>

          <p>
            A collection of thoughts and articles covering topics
            such as money, farmers, education, India, society,
            and everyday experiences.
          </p>

          <div className="blog-topics">
            <span>Money</span>
            <span>Farmers</span>
            <span>Education</span>
            <span>India</span>
            <span>Society</span>
          </div>

          <a
            href="https://www.blogger.com/blog/posts/3452796251093109869"
            target="_blank"
            rel="noreferrer"
            className="blog-link"
          >
            Explore General Blogs <span>↗</span>
          </a>
        </article>

        {/* Educational Blogs */}
        <article className="blog-card educational-blog">
          <div className="blog-card-top">
            <div className="blog-icon">⌘</div>
            <span className="blog-category">TECHNICAL WRITING</span>
          </div>

          <h3>Educational Blogs</h3>

          <p>
            Simplifying technical concepts and exploring how
            real-world applications and technologies work.
          </p>

          <div className="blog-topics">
            <span>Local RAG</span>
            <span>WhatsApp Architecture</span>
            <span>Airbnb Architecture</span>
          </div>

          <a
            href="https://www.blogger.com/blog/posts/2008948770544721172"
            target="_blank"
            rel="noreferrer"
            className="blog-link"
          >
            Explore Educational Blogs <span>↗</span>
          </a>
        </article>

      </div>
    </section>
  );
}

export default Blogs;
