
import marleneImg from '../assets/pict.jpeg'

function About() {
  return (
    <section className="section section-muted about-section" id="about">
      <div className="about-image-wrap">
        <img
          src={marleneImg}
          alt="Marlene Uwamahoro"
          className="about-image"
          loading="lazy"
        />
      </div>

      <div className="about-copy">
        <p className="eyebrow">ABOUT ME</p>

        <h2 className="section-title">
          Turning ideas into practical technology solutions
        </h2>

        <p>
          I am a Software Engineering graduate from Adventist
          University of Central Africa (AUCA), with practical
          experience in full-stack development, backend API
          development, and IT support. I use Python, Flask,
          Django REST Framework, JavaScript, React, and SQL
          to build web applications and database-driven systems.
        </p>

        <p>
          Through my academic projects and Full Stack Software
          Engineering training at Moringa School, I have worked
          on solutions in education, agriculture, transportation,
          and health. These experiences have strengthened my
          problem-solving, teamwork, and software development skills.
        </p>

        <p>
          I am passionate about continuous learning, software
          engineering, and exploring artificial intelligence
          and machine learning to solve real-world challenges.
        </p>
      </div>
    </section>
  )
}

export default About
