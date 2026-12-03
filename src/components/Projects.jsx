import ProjectCard from './ProjectCard'

function Projects() {
  const projects = [
    {
      title:
        'AI-Powered Personalized Weight Management System with Computer Vision Food Recognition',
      description:
        'Final-year mobile health project focused on personalized dietary analysis and weight management.',
      role: 'Final-Year Project',
      technologies: ['Python', 'Flask', 'SQLite', 'Computer Vision'],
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
        'A transport booking platform where passengers can explore routes, find available vehicles, and make bookings while providers manage their services and users.',
      role: 'Full-Stack Developer · Team Project',
      technologies: ['React', 'Python', 'Flask', 'Postman', 'REST APIs'],
      contributionSections: [
  {
    title: 'Frontend',
    items: [
      'Implemented protected routes for Home and Dashboard, including login redirection.',
      'Integrated profile, route, stop, and vehicle-search functionality with backend APIs.',
      'Developed a bookings dashboard displaying daily and weekly statistics, average bookings, and the busiest booking day.',
      'Styled the Login and Account Creation pages.'
    ]
  },
  {
    title: 'Backend',
    items: [
      'Developed REST APIs for route information, route stops, and passenger and user profile retrieval.',
      'Implemented user management APIs supporting creation, retrieval, updating, deletion, pagination, and SACCO-based access.'
    ]
  }
],
      github: 'https://github.com/RobertTRL/Public-Transport-Booking-System'
    },
    {
      title: 'Agri Connect',
      description:
        'An agricultural management platform designed to help cooperatives manage products, inventory, buyers, orders, reports, and communication with members.',
      role: 'Frontend Developer · Team Project',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      highlights: [
        'Built dashboard interfaces for managing agricultural products.',
        'Implemented functionality for adding products and managing inventory.',
        'Worked on pages for reports, orders, and buyers.',
        'Developed member-management functionality.',
        'Implemented messaging functionality to support communication with cooperative members.'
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