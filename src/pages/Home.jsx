
import { Link } from 'react-router-dom'
import marleneImg from '../assets/pict.jpeg'

function Home() {
  return (
    <section className="home-section">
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
          <span> | </span>
          Aspiring AI & Machine Learning Engineer
        </h2>

        <p className="home-bio">
          I am a Software Engineering graduate with practical
          experience in frontend development, Python backend
          development, and IT support. I build web applications
          using React, JavaScript, Python, and Flask. I am
          particularly interested in applying artificial
          intelligence and machine learning to real-world
          challenges in healthcare and agriculture.
        </p>

        <div className="home-buttons">
          <Link to="/projects" className="home-primary-btn">
            Explore My Projects
          </Link>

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
            rel="noreferrer"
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
        />
      </div>
    </section>
  )
}

export default Home
