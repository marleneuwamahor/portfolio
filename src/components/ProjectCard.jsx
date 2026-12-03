function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <p className="project-role">{project.role}</p>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.contributionSections ? (
        <div className="project-contribution-sections">
          {project.contributionSections.map(section => (
            <section key={section.title} aria-label={`${section.title} contributions`}>
              <h4>{section.title}</h4>
              <ul className="project-highlights">
                {section.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      ) : project.highlights ? (
        <ul className="project-highlights">
          {project.highlights.map(item => <li key={item}>{item}</li>)}
        </ul>
      ) : null}
      {project.technologies && (
        <ul className="project-tags" aria-label="Technologies used">
          {project.technologies.map(item => <li key={item}>{item}</li>)}
        </ul>
      )}
      {(project.github || project.live) && (
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export default ProjectCard