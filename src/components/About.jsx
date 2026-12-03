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
          Software engineer building practical technology solutions
        </h2>
        <p>
          I am a Software Engineering graduate from Adventist University of
          Central Africa (AUCA), with hands-on experience in full-stack web
          development, IT support, and technology-driven solutions. I work
          with Python, Flask, JavaScript, React, Next.js, REST APIs, and
          database-driven applications.
        </p>
        <p>
          I strengthened my practical skills through Moringa School&apos;s
          Full Stack Software Engineering Bootcamp. My project experience
          includes a personalized nutrition and weight-management concept,
          backend development for a virtual classroom, and frontend work on
          agricultural and e-commerce applications. I am passionate about
          software engineering and interested in AI, machine learning, and
          building useful solutions to real-world challenges.
        </p>
      </div>
    </section>
  )
}

export default About
