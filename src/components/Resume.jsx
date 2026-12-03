function Resume() {
  const categories = [
    {
      category: 'Programming Languages',
      items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL', 'HTML5', 'CSS3']
    },
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design']
    },
    {
      category: 'Backend',
      items: ['Flask', 'Spring Boot', 'REST APIs', 'Database Integration']
    },
    {
      category: 'Databases',
      items: ['SQL', 'MySQL', 'Database Design']
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Agile Development']
    },
    {
      category: 'Core Competencies',
      items: [
        'Object-Oriented Programming',
        'Software Design Principles',
        'API Development',
        'Debugging',
        'Testing',
        'Problem-Solving',
        'Communication',
        'Attention to Detail',
        'Customer Service'
      ]
    }
  ]

  return (
    <section className="section section-muted resume-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">BACKGROUND</p>
        <h2 className="section-title">Skills, Education &amp; Experience</h2>
        <p className="section-intro">
          My technical skills, education, training, and professional experience.
        </p>
      </div>

      <div className="skills-grid">
        {categories.map(group => (
          <article className="resume-card" key={group.category}>
            <h3>{group.category}</h3>
            <ul className="skill-list">
              {group.items.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>

      <div className="resume-history">
        <article className="resume-card">
          <p className="eyebrow">EDUCATION</p>
          <h3>Bachelor of Science in Software Engineering</h3>
          <p className="resume-place">
            Adventist University of Central Africa (AUCA) · Kigali, Rwanda
          </p>
          <p>2022–2026</p>
        </article>

        <article className="resume-card">
          <p className="eyebrow">PROFESSIONAL TRAINING</p>
          <div className="resume-entry">
            <h3>Full Stack Software Engineering Bootcamp</h3>
            <p className="resume-place">Moringa School · Remote</p>
            <p>February 2026–September 2026 · Completed</p>
          </div>
          <div className="resume-entry">
            <h3>Software Engineering Externship</h3>
            <p className="resume-place">Jackal Tech Ltd · Kigali, Rwanda</p>
            <p>May 2025–August 2025</p>
          </div>
          <div className="resume-entry">
            <h3>Frontend Development Training</h3>
            <p className="resume-place">SheCanCode · Rwanda</p>
          </div>
        </article>

        <article className="resume-card">
          <p className="eyebrow">EXPERIENCE</p>
          <h3>Printing and Graphic Design Assistant</h3>
          <p className="resume-place">Kigali, Rwanda · 2021–2025</p>
          <ul className="resume-bullets">
            <li>Designed and edited posters, documents, and digital materials.</li>
            <li>Assisted with printing, scanning, document formatting, and computer-based services.</li>
            <li>Managed client requests while meeting quality standards and deadlines.</li>
            <li>Developed communication, attention to detail, and customer service skills.</li>
          </ul>
        </article>

        <article className="resume-card">
          <p className="eyebrow">LANGUAGES</p>
          <ul className="skill-list">
            <li>Kinyarwanda · Native</li>
            <li>English · Spoken and Written</li>
          </ul>
        </article>
      </div>

      <a
        href="/cv.pdf"
        download="Marlene_Uwamahoro_CV.pdf"
        className="download-cv"
      >
        Download CV
      </a>
    </section>
  )
}

export default Resume
