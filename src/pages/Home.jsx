
import marleneImg from '../assets/pict.jpeg'

function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-content">
        <span className="home-badge">
          SOFTWARE ENGINEERING GRADUATE
        </span>

        <p className="home-greeting">Hello, I'm</p>

        <h1 className="home-name">
          Marlene Uwamahoro
        </h1>

        <h2 className="home-role">
          Software Engineer <span className="home-role-divider">|</span>{' '}
          Aspiring AI &amp; Machine Learning Engineer
        </h2>

        <p className="home-bio">
          Software Engineering graduate from AUCA with hands-on experience
          in full-stack web development, IT support, and technology-driven
          solutions. I build responsive applications and REST APIs, and I
          am interested in applying technology to real-world challenges.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="home-primary-btn">
            Explore My Projects
          </a>

          <a
            href="/cv.pdf"
            download="Marlene_Uwamahoro_CV.pdf"
            className="home-secondary-btn"
          >
            Download CV
          </a>
        </div>

        <div className="home-socials">
          <a
            href="https://github.com/marleneuwamahoro"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/marlene-uwamahoro-69a56b236/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:marleneuwamahoro422@gmail.com">
            Email
          </a>
        </div>
      </div>

      <div className="home-image-container">
        <img
          src={marleneImg}
          alt="Marlene Uwamahoro"
          className="home-image"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

export default Home
