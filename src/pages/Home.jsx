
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
          Software Engineer
          <span className="home-role-divider"> | </span>
          Full-Stack Developer
        </h2>

        <p className="home-bio">
          I am a Software Engineering graduate from AUCA with
          hands-on experience building web applications, developing
          REST APIs, and supporting IT systems. I work with Python,
          Flask, React, JavaScript, and databases to create practical
          technology solutions. I am also interested in artificial
          intelligence and machine learning.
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
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/marlene-uwamahoro-69a56b236/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:marleneuwamahoro422@gmail.com">
            Email ↗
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
