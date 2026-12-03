import ProjectCard from './ProjectCard'

function Projects() {
  const projects = [
    {
      title:
        'AI-Powered Personalized Weight Management System with Computer Vision Food Recognition',
      description:
        'Final-year mobile health project focused on personalized dietary analysis and weight management.',
      role: 'Final-Year Project',
      technologies: ['AI', 'Machine Learning', 'Computer Vision', 'Mobile Health'],
      highlights: [
        'Designed an approach using computer-vision concepts to support food recognition and nutritional guidance.',
        'Designed features for tracking eating patterns and providing personalized recommendations.',
        'Researched user needs through surveys and interviews with nutrition professionals.'
      ]
    },
    {
      title: 'KONNECT Virtual Classroom',
      description:
        'Virtual classroom platform supporting course management, student enrollment, live sessions, and attendance tracking.',
      role: 'Individual Backend Developer',
      technologies: [
        'Python',
        'Django REST Framework',
        'PostgreSQL',
        'JWT',
        'Swagger',
        'Render'
      ],
      highlights: [
        'Designed REST APIs for authentication, courses, enrollments, live sessions, and attendance.',
        'Implemented JWT authentication, role-based access, and teacher approval workflows.',
        'Documented endpoints with Swagger and deployed the backend on Render.'
      ],
      github: 'https://github.com/marleneuwamahor/KONNECT'
    },
    {
      title: 'Public Transport Booking System',
      description:
        'Team-built booking platform to help passengers explore transport options and reserve seats.',
      role: 'Full-Stack Developer · Team Project',
      technologies: ['React', 'Python', 'Flask', 'PostgreSQL'],
      highlights: [
        'Contributed passenger route search, trip discovery, seat reservations, and booking history.',
        'Developed Flask REST APIs and contributed to provider tools for routes, vehicles, stops, and schedules.'
      ],
      github: 'https://github.com/RobertTRL/Public-Transport-Booking-System'
    },
    {
      title: 'Agri Connect',
      description:
        'Agricultural management platform for products, inventory, buyers, orders, and reports.',
      role: 'Frontend Developer · Team Project',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      highlights: [
        'Built responsive dashboard interfaces and reusable interactive frontend components.',
        'Collaborated with teammates using Git workflows, feature branches, and pull requests.'
      ],
      live: 'https://agri-connect-frotned-end-7duu.vercel.app/'
    },
    {
      title: 'React E-Commerce Admin Portal',
      description:
        'Responsive administration portal for managing products and application data.',
      role: 'Frontend Developer',
      technologies: ['React', 'Vite', 'React Router', 'Context API', 'Tailwind CSS'],
      highlights: [
        'Developed a responsive single-page administration platform for managing products and application data.',
        'Implemented product creation, updating, searching, and state management features.',
        'Integrated frontend components with REST APIs and applied reusable component architecture.'
      ],
      github: 'https://github.com/marleneuwamahoro/e-commerce'
    }
  ]

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SELECTED WORK</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-intro">
          A selection of projects and the contributions I made.
        </p>
      </div>
      <div className="project-grid">
        {projects.map(project => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects