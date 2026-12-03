
function Resume() {
  const categories = [
    {
      category: 'Programming Languages',
      items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL', 'HTML5', 'CSS3']
    },
    {
      category: 'Frontend Development',
      items: ['React', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design']
    },
    {
      category: 'Backend Development',
      items: ['Flask', 'Django REST Framework', 'REST APIs', 'API Integration']
    },
    {
      category: 'Databases',
      items: ['PostgreSQL', 'SQLite', 'Database Design']
    },
    {
      category: 'Development Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman']
    },
    {
      category: 'Professional Skills',
      items: [
        'Problem-Solving',
        'Debugging',
        'Teamwork',
        'Communication',
        'Technical Support',
        'Customer Service'
      ]
    }
  ]

  return (
    <section className="section section-muted resume-section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">MY BACKGROUND</p>
        <h2 className="section-title">Skills, Education & Experience</h2>
        <p className="section-intro">
          My technical knowledge, academic background, professional
          training, and practical experience.
        </p>
      </div>

      <div className="skills-grid">
        {categories.map(group => (
          <article className="resume-card" key={group.category}>
            <h3>{group.category}</h3>
            <ul className="skill-list">
              {group.items.map(skill => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="resume-history">
        <article className="resume-card">
          <p className="eyebrow">EDUCATION</p>
          <h3>Bachelor of Science in Software Engineering</h3>
          <p className="resume-place">
            Adventist University of Central Africa (AUCA)
            · Kigali, Rwanda
          </p>
          <p>2022–2026</p>
          <p>GPA: 3.90</p>
        </article>

        <article className="resume-card">
          <p className="eyebrow">PROFESSIONAL TRAINING</p>

          <div className="resume-entry">
            <h3>Full Stack Software Engineering Bootcamp</h3>
            <p className="resume-place">Moringa School</p>
            <p>2026 · Completed</p>
          </div>

          <div className="resume-entry">
            <h3>Software Engineering Externship</h3>
            <p className="resume-place">Jackal Tech Ltd</p>
            <p>May 2025 – August 2025</p>
          </div>

          <div className="resume-entry">
            <h3>Frontend Development Training</h3>
            <p className="resume-place">SheCanCode</p>
            <p>Completed</p>
          </div>
        </article>

        <article className="resume-card">
          <p className="eyebrow">WORK EXPERIENCE</p>

          <div className="resume-entry">
            <h3>IT Support Intern</h3>
            <p className="resume-place">
              WASAC · Rwanda
            </p>
            <ul className="resume-bullets">
              <li>Provided technical support and troubleshooting assistance.</li>
              <li>Supported users with day-to-day IT-related issues.</li>
            </ul>
          </div>

          <div className="resume-entry">
            <h3>Printing and Graphic Design Assistant</h3>
            <p className="resume-place">Kigali, Rwanda · 2021–2025</p>
            <ul className="resume-bullets">
              <li>Designed and edited posters, documents, and digital materials.</li>
              <li>Assisted with printing, scanning, and document formatting.</li>
              <li>Handled customer requests while meeting quality standards and deadlines.</li>
            </ul>
          </div>
        </article>

        <article className="resume-card">
          <p className="eyebrow">CERTIFICATIONS</p>
          

          <div className="resume-entry">
            <h3>Frontend Development</h3>
            <p className="resume-place">SheCanCode</p>
          </div>

          <div className="resume-entry">
            <h3>Full Stack Software Engineering</h3>
            <p className="resume-place">Moringa School</p>
          </div>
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
