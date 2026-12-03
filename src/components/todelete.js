// import { useState } from 'react'
// import marleneImg from '../assets/pict.jpeg'

// function About() {
//   const [showMore, setShowMore] = useState(false)

//   const sectionStyle = { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '80px', padding: '80px', minHeight: '100vh', backgroundColor: '#0f172a' }
//   const photoStyle = { width: '320px', height: '380px', objectFit: 'cover', borderRadius: '16px', flexShrink: 0, boxShadow: '0 20px 60px rgba(59,130,246,0.15)', border: '2px solid rgba(59,130,246,0.2)' }
//   const tagStyle = { display: 'inline-block', padding: '5px 14px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '16px', border: '1px solid rgba(59,130,246,0.2)', letterSpacing: '1px' }
//   const titleStyle = { fontFamily: 'Lora, serif', fontSize: '2.6rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '16px' }
//   const paraStyle = { fontSize: '1rem', lineHeight: '1.9', color: '#94a3b8', marginBottom: '20px' }
//   const btnStyle = { display: 'inline-block', padding: '12px 32px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.95rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }
//   const statsStyle = { display: 'flex', gap: '40px', marginBottom: '32px', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.06)' }
//   const statNumStyle = { fontSize: '2.2rem', fontWeight: 'bold', color: '#3b82f6' }
//   const statLabelStyle = { color: '#94a3b8', fontSize: '0.8rem', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '1px' }

//   return (
//     <section style={sectionStyle}>
//     <img src={marleneImg} alt="Marlene" style={photoStyle} />

//     <div style={{ maxWidth: '560px' }}>
//       <span style={tagStyle}>ABOUT ME</span>

//       <h2 style={titleStyle}>
//         Software Engineer & Full-Stack Web Developer
//       </h2>

//       <div style={statsStyle}>
//         {[
//           { num: '2+', label: 'Years of Learning Experience' },
//           { num: '5+', label: 'Real Projects Built' },
//           { num: '8+', label: 'Technologies Used' }
//         ].map((s, i) => (
//           <div key={i}>
//             <div style={statNumStyle}>{s.num}</div>
//             <div style={statLabelStyle}>{s.label}</div>
//           </div>
//         ))}
      
//         </div>
//      <p style={paraStyle}>
//   I am a Software Engineering graduate with practical experience in web development and IT support.
//   During my studies, bootcamp training, and externship, I worked on real-world projects including
//   responsive web applications, dashboards, and system support tasks.
// </p>

// {showMore && (
//   <div>
//     <p style={paraStyle}>
//       I have strong skills in HTML, CSS, JavaScript, and version control using Git and GitHub.
//       I also have experience working with Python and Flask for backend development, building simple
//       APIs and server-side applications. I enjoy creating clean, responsive, and user-friendly interfaces.
//     </p>

//     <p style={paraStyle}>
//       I am currently strengthening my expertise in React and backend development, with growing
//       experience in full-stack application development using modern frontend and backend technologies.
//     </p>
  
//           </div>
//         )}
//         <button style={btnStyle} onClick={() => setShowMore(!showMore)}>
//           {showMore ? 'See Less ↑' : 'Read More ↓'}
//         </button>
//       </div>
//     </section>
//   )
// }

// export default About
// import { useState } from 'react'

// function AddProjectForm({ onAdd }) {
//   const [form, setForm] = useState({ title: '', description: '', tech: '', image: '' })
//   const [error, setError] = useState('')

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   function handleSubmit(e) {
//     e.preventDefault()
//     if (!form.title || !form.description) {
//       setError('Title and description are required!')
//       return
//     }
//     onAdd({
//       title: form.title,
//       description: form.description,
//       tech: form.tech.split(',').map(t => t.trim()).filter(t => t),
//       image: form.image || 'https://picsum.photos/400/300'
//     })
//     setForm({ title: '', description: '', tech: '', image: '' })
//     setError('')
//   }

//   const inputStyle = {
//     width: '100%',
//     padding: '14px 18px',
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     border: 'none',
//     borderRadius: '6px',
//     color: 'white',
//     fontSize: '0.95rem',
//     outline: 'none',
//     marginBottom: '16px',
//     fontFamily: 'Nunito, sans-serif',
//     boxSizing: 'border-box'
//   }

//   const wrapStyle = {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: '16px',
//     padding: '30px',
//     marginBottom: '30px'
//   }

//   const btnStyle = {
//     padding: '12px 30px',
//     backgroundColor: '#c0635a',
//     color: 'white',
//     border: 'none',
//     borderRadius: '50px',
//     fontWeight: 'bold',
//     fontSize: '1rem',
//     cursor: 'pointer'
//   }

//   return (
//     <div style={wrapStyle}>
//       <h3 style={{ fontFamily: 'Lora, serif', fontSize: '1.6rem', color: 'white', marginBottom: '20px' }}>
//         ➕ Add New Project
//       </h3>
//       {error && <p style={{ color: '#fc8181', marginBottom: '16px' }}>⚠️ {error}</p>}
//       <form onSubmit={handleSubmit}>
//         <input name="title" value={form.title} onChange={handleChange} placeholder="Project Title *" style={inputStyle} />
//         <textarea name="description" value={form.description} onChange={handleChange} placeholder="Project Description *" rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
//         <input name="tech" value={form.tech} onChange={handleChange} placeholder="Technologies (HTML, CSS, JS)" style={inputStyle} />
//         <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL (optional)" style={inputStyle} />
//         <button type="submit" style={btnStyle}>Add Project ✓</button>
//       </form>
//     </div>
//   )
// }

// export default AddProjectForm
// import { useState } from 'react'

// function Contact() {
//   const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '', message: '' })
//   const [sent, setSent] = useState(false)

//   function handleChange(e) {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   function handleSubmit(e) {
//     e.preventDefault()
//     if (!form.firstName || !form.email || !form.message) {
//       alert('Please fill required fields!')
//       return
//     }
//     setSent(true)
//   }

//   const sectionStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 80px', minHeight: '100vh', backgroundColor: '#0f172a' }
//   const tagStyle = { display: 'inline-block', padding: '5px 14px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '16px', border: '1px solid rgba(59,130,246,0.2)', letterSpacing: '1px' }
//   const titleStyle = { fontFamily: 'Lora, serif', fontSize: '2.6rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '12px', textAlign: 'center' }
//   const subtitleStyle = { color: '#94a3b8', fontSize: '1rem', marginBottom: '60px', textAlign: 'center' }
//   const bodyStyle = { display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '40px', width: '100%', maxWidth: '1000px' }
//   const infoCardStyle = { backgroundColor: '#1e293b', borderRadius: '16px', padding: '40px', border: '1px solid rgba(59,130,246,0.1)' }
//   const infoTitleStyle = { fontFamily: 'Lora, serif', fontSize: '1.5rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '16px' }
//   const infoParaStyle = { color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.7', marginBottom: '30px' }
//   const itemStyle = { display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }
//   const iconBoxStyle = { width: '44px', height: '44px', borderRadius: '10px', backgroundColor: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0, border: '1px solid rgba(59,130,246,0.2)' }
//   const itemLabelStyle = { display: 'block', color: '#3b82f6', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }
//   const itemValueStyle = { color: '#94a3b8', fontSize: '0.9rem' }
//   const formCardStyle = { backgroundColor: '#1e293b', borderRadius: '16px', padding: '40px', border: '1px solid rgba(59,130,246,0.1)' }
//   const inputStyle = { width: '100%', padding: '14px 18px', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(226,232,240,0.1)', borderRadius: '8px', color: '#e2e8f0', fontSize: '0.95rem', outline: 'none', fontFamily: 'Nunito, sans-serif', boxSizing: 'border-box' }
//   const rowStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }
//   const sendBtnStyle = { width: '100%', padding: '15px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }

//   const contactItems = [
//     { icon: '✉️', label: 'Email', value: 'marleneuwamahoro422@gmail.com' },
//     { icon: '📞', label: 'Phone', value: '+250789660816' },
//     { icon: '📍', label: 'Location', value: 'Kigali – Rwanda' }
//   ]

//   return (
//     <section style={sectionStyle}>
//       <span style={tagStyle}>GET IN TOUCH</span>
//       <h2 style={titleStyle}>Contact Me</h2>
//       <p style={subtitleStyle}>I am always open to new opportunities and collaborations</p>

//       <div style={bodyStyle}>
//         <div style={infoCardStyle}>
//           <h3 style={infoTitleStyle}>Let's talk!</h3>
//           <p style={infoParaStyle}>Feel free to reach out through any of these channels. I will get back to you as soon as possible.</p>
//           {contactItems.map((item, i) => (
//             <div key={i} style={itemStyle}>
//               <div style={iconBoxStyle}>{item.icon}</div>
//               <div>
//                 <strong style={itemLabelStyle}>{item.label}</strong>
//                 <span style={itemValueStyle}>{item.value}</span>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div style={formCardStyle}>
//           {sent ? (
//             <div style={{ textAlign: 'center', padding: '40px 0' }}>
//               <p style={{ fontSize: '4rem', marginBottom: '16px' }}>🎉</p>
//               <h3 style={{ color: '#3b82f6', fontSize: '1.8rem', marginBottom: '12px' }}>Message Sent!</h3>
//               <p style={{ color: '#94a3b8' }}>Thanks {form.firstName}! I will reply soon.</p>
//               <button style={{ ...sendBtnStyle, marginTop: '24px', width: 'auto', padding: '12px 30px' }} onClick={() => { setSent(false); setForm({ firstName: '', lastName: '', phone: '', email: '', message: '' }) }}>Send Another</button>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmit}>
//               <div style={rowStyle}>
//                 <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name *" style={inputStyle} />
//                 <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" style={inputStyle} />
//               </div>
//               <div style={rowStyle}>
//                 <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" style={inputStyle} />
//                 <input name="email" value={form.email} onChange={handleChange} placeholder="Email *" style={inputStyle} />
//               </div>
//               <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message *" rows={6} style={{ ...inputStyle, resize: 'vertical', marginBottom: '20px', display: 'block' }} />
//               <button type="submit" style={sendBtnStyle}>Send Message 🚀</button>
//             </form>
//           )}
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Contact
// import { NavLink } from 'react-router-dom'

// function Navbar() {
//   const navStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 80px', position: 'sticky', top: 0, zIndex: 100, backgroundColor: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(59,130,246,0.15)' }
//   const logoStyle = { fontFamily: 'Caveat, cursive', fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6', letterSpacing: '2px' }
//   const ulStyle = { display: 'flex', gap: '40px', listStyle: 'none', margin: 0, padding: 0 }

//   const links = [
//     { path: '/', label: 'Home' },
//     { path: '/about', label: 'About' },
//     { path: '/projects', label: 'Project' },
//     { path: '/resume', label: 'Resume' },
//     { path: '/contact', label: 'Contact' }
//   ]

//   return (
//     <nav style={navStyle}>
//       <div style={logoStyle}>Portfolio</div>
//       <ul style={ulStyle}>
//         {links.map((link, i) => (
//           <li key={i}>
//             <NavLink
//               to={link.path}
//               end={link.path === '/'}
//               style={({ isActive }) => ({
//                 color: isActive ? '#3b82f6' : '#e2e8f0',
//                 textDecoration: 'none',
//                 fontWeight: '600',
//                 fontSize: '0.95rem',
//                 letterSpacing: '0.5px',
//                 borderBottom: isActive ? '2px solid #3b82f6' : 'none',
//                 paddingBottom: isActive ? '4px' : '0'
//               })}
//             >
//               {link.label}
//             </NavLink>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   )
// }

// export default Navbar
// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// function ProjectCard({ project }) {
//   const [isOpen, setIsOpen] = useState(false)
//   const [hovered, setHovered] = useState(false)
//   const navigate = useNavigate()

//   const cardStyle = { borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', backgroundColor: '#1e293b', border: '1px solid rgba(59,130,246,0.15)', transform: hovered ? 'translateY(-6px)' : 'translateY(0)', transition: 'all 0.3s ease', boxShadow: hovered ? '0 20px 40px rgba(59,130,246,0.15)' : '0 4px 20px rgba(0,0,0,0.3)' }
//   const imageStyle = { width: '100%', height: '240px', objectFit: 'cover', display: 'block' }
//   const descStyle = { padding: '28px', backgroundColor: '#1e293b', borderTop: '2px solid #3b82f6' }
//   const titleStyle = { fontFamily: 'Lora, serif', fontSize: '1.3rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '10px' }
//   const paraStyle = { fontSize: '0.9rem', lineHeight: '1.7', color: '#94a3b8', marginBottom: '16px' }
//   const badgeStyle = { display: 'inline-block', padding: '4px 12px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600', marginRight: '6px', marginBottom: '6px', border: '1px solid rgba(59,130,246,0.2)' }
//   const btnViewStyle = { padding: '8px 20px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer', marginRight: '8px', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' }
//   const btnCloseStyle = { padding: '8px 20px', backgroundColor: 'transparent', color: '#94a3b8', border: '1px solid rgba(226,232,240,0.1)', borderRadius: '8px', fontSize: '0.85rem', cursor: 'pointer' }

//   return (
//     <div style={cardStyle} onClick={() => setIsOpen(!isOpen)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
//       <img src={project.image} alt={project.title} style={imageStyle} />
//       {isOpen && (
//         <div style={descStyle}>
//           <h3 style={titleStyle}>{project.title}</h3>
//           <p style={paraStyle}>{project.description}</p>
//           <div style={{ marginBottom: '16px' }}>
//             {project.tech && project.tech.map((t, i) => (
//               <span key={i} style={badgeStyle}>{t}</span>
//             ))}
//           </div>
//           <div>
//             <button style={btnViewStyle} onClick={(e) => { e.stopPropagation(); navigate(`/projects/${project.id}`) }}>View Details →</button>
//             <button style={btnCloseStyle} onClick={(e) => { e.stopPropagation(); setIsOpen(false) }}>✕ Close</button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default ProjectCard
// import { useState } from 'react'
// import ProjectCard from './ProjectCard'
// import AddProjectForm from './AddProjectForm'
// import img4 from '../assets/img4.jpg'
// import img5 from '../assets/img5.jpg'

// function Projects() {
//   const [projects, setProjects] = useState([
//     { id: 1, title: 'School Management System', description: 'Designed a web application to manage school activities such as student records, attendance, and course management.', image: img4, tech: ['HTML', 'CSS', 'JavaScript'] },
//     { id: 2, title: 'Dry Cleaning Management System', description: 'Developed a web-based system to manage dry cleaning operations, including customer orders, service tracking, and payment management.', image: img5, tech: ['HTML', 'CSS', 'JavaScript'] }
//   ])

//   const [showForm, setShowForm] = useState(false)

//   function addProject(newProject) {
//     setProjects([...projects, { ...newProject, id: Date.now() }])
//     setShowForm(false)
//   }

//   const sectionStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 80px', minHeight: '100vh', backgroundColor: '#0f172a' }
//   const tagStyle = { display: 'inline-block', padding: '5px 14px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '16px', border: '1px solid rgba(59,130,246,0.2)', letterSpacing: '1px' }
//   const titleStyle = { fontFamily: 'Lora, serif', fontSize: '2.6rem', fontWeight: 'bold', color: '#e2e8f0', textAlign: 'center', marginBottom: '12px' }
//   const subtitleStyle = { color: '#94a3b8', textAlign: 'center', marginBottom: '50px', fontSize: '1rem' }
//   const addBtnStyle = { padding: '12px 30px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '0.95rem', cursor: 'pointer', marginBottom: '50px', boxShadow: '0 4px 20px rgba(59,130,246,0.3)' }
//   const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px', width: '100%', maxWidth: '1100px' }

//   return (
//     <section style={sectionStyle}>
//       <span style={tagStyle}>MY WORK</span>
//       <h2 style={titleStyle}>Featured Projects</h2>
//       <p style={subtitleStyle}>Things I have built so far</p>
//       <button style={addBtnStyle} onClick={() => setShowForm(!showForm)}>
//         {showForm ? '✕ Cancel' : '➕ Add New Project'}
//       </button>
//       {showForm && <AddProjectForm onAdd={addProject} />}
//       <div style={gridStyle}>
//         {projects.map(project => (
//           <ProjectCard key={project.id} project={project} />
//         ))}
//       </div>
//     </section>
//   )
// }

// export default Projects
// function Resume() {
//   const skills = [
//     { name: 'HTML & CSS', level: 90 },
//     { name: 'JavaScript', level: 70 },
//     { name: 'React', level: 50 },
//     { name: 'Git & GitHub', level: 85 },
//     { name: 'Python', level: 70 },
//     { name: 'MySQL', level: 75 }
//   ]

//   const categories = [
//     { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
//     { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
//     { category: 'Backend', items: ['Node.js', 'Python', 'MySQL'] },
//     { category: 'Soft Skills', items: ['Teamwork', 'Communication', 'Problem Solving'] }
//   ]

//   const sectionStyle = { display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', padding: '80px 80px', backgroundColor: '#0f172a' }
//   const tagStyle = { display: 'inline-block', padding: '5px 14px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '16px', border: '1px solid rgba(59,130,246,0.2)', letterSpacing: '1px' }
//   const titleStyle = { fontFamily: 'Lora, serif', fontSize: '2.6rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '12px', textAlign: 'center' }
//   const subtitleStyle = { color: '#94a3b8', fontSize: '1rem', marginBottom: '60px', textAlign: 'center' }
//   const contentStyle = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', width: '100%', maxWidth: '960px', marginBottom: '60px' }
//   const skillNameStyle = { color: '#e2e8f0', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }
//   const trackStyle = { width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }
//   const cardStyle = { backgroundColor: '#1e293b', borderRadius: '12px', padding: '20px', border: '1px solid rgba(59,130,246,0.1)' }
//   const categoryStyle = { color: '#3b82f6', fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px' }
//   const badgeStyle = { display: 'inline-block', padding: '4px 12px', backgroundColor: 'rgba(59,130,246,0.08)', color: '#94a3b8', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600', margin: '3px', border: '1px solid rgba(59,130,246,0.15)' }
//   const downloadBtnStyle = { display: 'inline-block', padding: '16px 50px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', textDecoration: 'none', boxShadow: '0 4px 20px rgba(59,130,246,0.4)' }

//   return (
//     <div style={sectionStyle}>
//       <span style={tagStyle}>MY RESUME</span>
//       <h2 style={titleStyle}>Skills & Experience</h2>
//       <p style={subtitleStyle}>What I bring to the table</p>

//       <div style={contentStyle}>
//         <div>
//           <h3 style={{ color: '#e2e8f0', marginBottom: '28px', fontFamily: 'Lora, serif', fontSize: '1.2rem' }}>Skill Levels</h3>
//           {skills.map(function(skill, i) {
//             return (
//               <div key={i}>
//                 <div style={skillNameStyle}>
//                   <span>{skill.name}</span>
//                   <span style={{ color: '#3b82f6' }}>{skill.level}%</span>
//                 </div>
//                 <div style={trackStyle}>
//                   <div style={{ height: '100%', width: skill.level + '%', backgroundColor: '#3b82f6', borderRadius: '3px' }}></div>
//                 </div>
//               </div>
//             )
//           })}
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
//           {categories.map(function(group, i) {
//             return (
//               <div key={i} style={cardStyle}>
//                 <h4 style={categoryStyle}>{group.category}</h4>
//                 <div>
//                   {group.items.map(function(skill, j) {
//                     return (
//                       <span key={j} style={badgeStyle}>{skill}</span>
//                     )
//                   })}
//                 </div>
//               </div>
//             )
//           })}
//         </div>
//       </div>

//       <a href="/cv.pdf" download="Marlene_Uwamahoro_CV.pdf" style={downloadBtnStyle}>⬇ Download Full CV</a>
//     </div>
//   )
// }


// export default Resume
// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import marleneImg from '../assets/pict.jpeg'

// function Home() {
//   const roles = ['Frontend Developer','Backend Developer', 'Full-Stack Software Developer', 'Software Engineer', 'Web Developer']
//   const [roleText, setRoleText] = useState('')
//   const [roleIndex, setRoleIndex] = useState(0)
//   const [charIndex, setCharIndex] = useState(0)
//   const [isDeleting, setIsDeleting] = useState(false)

//   useEffect(() => {
//     const currentRole = roles[roleIndex]
//     const speed = isDeleting ? 60 : 100
//     const timer = setTimeout(() => {
//       if (!isDeleting) {
//         setRoleText(currentRole.substring(0, charIndex + 1))
//         setCharIndex(prev => prev + 1)
//         if (charIndex + 1 === currentRole.length) {
//           setTimeout(() => setIsDeleting(true), 1800)
//         }
//       } else {
//         setRoleText(currentRole.substring(0, charIndex - 1))
//         setCharIndex(prev => prev - 1)
//         if (charIndex - 1 === 0) {
//           setIsDeleting(false)
//           setRoleIndex(prev => (prev + 1) % roles.length)
//         }
//       }
//     }, speed)
//     return () => clearTimeout(timer)
//   }, [charIndex, isDeleting, roleIndex])

//   const sectionStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 80px', minHeight: '100vh', gap: '60px', backgroundColor: '#0f172a' }
//   const greetingStyle = { color: '#3b82f6', fontStyle: 'italic', marginBottom: '12px', fontSize: '1.1rem', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: '600' }
//   const nameStyle = { fontFamily: 'Lora, serif', fontSize: '3.5rem', fontWeight: 'bold', color: '#e2e8f0', marginBottom: '12px', lineHeight: '1.15' }
//   const roleStyle = { fontSize: '1.3rem', color: '#94a3b8', marginBottom: '30px' }
//   const roleAnimatedStyle = { color: '#3b82f6', fontWeight: 'bold' }
//   const cursorStyle = { color: '#3b82f6' }
//   const bioStyle = { fontSize: '1rem', lineHeight: '1.9', color: '#94a3b8', maxWidth: '520px', marginBottom: '40px' }
//   const buttonsStyle = { display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '30px' }
//   const btnHireStyle = { display: 'inline-block', padding: '14px 40px', backgroundColor: '#3b82f6', color: 'white', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', textDecoration: 'none', boxShadow: '0 4px 20px rgba(59,130,246,0.4)' }
//   const btnCVStyle = { display: 'inline-block', padding: '14px 40px', backgroundColor: 'transparent', color: '#e2e8f0', border: '2px solid rgba(226,232,240,0.2)', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', textDecoration: 'none' }
//   const socialWrapStyle = { display: 'flex', gap: '12px' }
//   const socialLinkStyle = { color: '#94a3b8', fontSize: '0.9rem', textDecoration: 'none', fontWeight: '600', padding: '8px 20px', border: '1px solid rgba(226,232,240,0.1)', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.03)' }
//   const photoStyle = { width: '320px', height: '320px', objectFit: 'cover', borderRadius: '16px', flexShrink: 0, boxShadow: '0 20px 60px rgba(59,130,246,0.2)', border: '2px solid rgba(59,130,246,0.3)' }
//   const badgeStyle = { display: 'inline-block', padding: '6px 16px', backgroundColor: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: '6px', fontSize: '0.8rem', fontWeight: '600', marginBottom: '20px', border: '1px solid rgba(59,130,246,0.2)', letterSpacing: '1px' }

//   return (
//     <section style={sectionStyle}>
//       <div style={{ maxWidth: '600px' }}>
//         <span style={badgeStyle}>AVAILABLE FOR HIRE ✅</span>
//         <p style={greetingStyle}>Hello, it's me</p>
//         <h1 style={nameStyle}>Marlene Uwamahoro</h1>
//         <p style={roleStyle}>
//           And I'm a{' '}
//           <span style={roleAnimatedStyle}>{roleText}</span>
//           <span style={cursorStyle}>|</span>
//         </p>
//         <p style={bioStyle}>
//           I am a Software Engineering student at AUCA with a strong passion 
//           for web development. I build responsive and user-friendly applications using
//            HTML, CSS, JavaScript, React, and Tailwind CSS, and I am continuously expanding 
//            my skills in full-stack development.
//         </p>
//         <div style={buttonsStyle}>
//           <Link to="/contact" style={btnHireStyle}>Hire Me 🚀</Link>
//           <a href="/cv.pdf" download="Marlene_CV.pdf" style={btnCVStyle}>Download CV ⬇</a>
//         </div>
//         <div style={socialWrapStyle}>
//           <a href="https://github.com/marleneuwamahoro" target="_blank" rel="noreferrer" style={socialLinkStyle}>🐙 GitHub</a>
//           <a href="https://www.linkedin.com/in/marlene-uwamahoro-69a56b236/" target="_blank" rel="noreferrer" style={socialLinkStyle}>💼 LinkedIn</a>
//           <a href="mailto:marleneuwamahoro422@gmail.com" style={socialLinkStyle}>✉️ Email</a>
//         </div>
//       </div>
//       <img src={marleneImg} alt="Marlene" style={photoStyle} />
//     </section>
//   )
// }

// export default Home
// import { useParams, useNavigate } from 'react-router-dom'
// import img4 from '../assets/img4.jpg'
// import img5 from '../assets/img5.jpg'

// const allProjects = [
//   {
//     id: 1,
//     title: 'School Management System',
//     description: 'Designed a web application to manage school activities such as student records, attendance, and course management.',
//     image: img4,
//     tech: ['HTML', 'CSS', 'JavaScript'],
//     github: '#',
//     live: '#'
//   },
//   {
//     id: 2,
//     title: 'Dry Cleaning Management System',
//     description: 'Developed a web-based system to manage dry cleaning operations, including customer orders, service tracking, and payment management.',
//     image: img5,
//     tech: ['HTML', 'CSS', 'JavaScript'],
//     github: '#',
//     live: '#'
//   }
// ]

// function ProjectDetails() {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const project = allProjects.find(p => p.id === Number(id))

//   if (!project) {
//     return (
//       <div style={{ textAlign: 'center', padding: '80px', color: 'white' }}>
//         <p style={{ fontSize: '4rem' }}>😕</p>
//         <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Project not found!</h2>
//         <button
//           onClick={() => navigate('/projects')}
//           style={{ padding: '12px 30px', backgroundColor: '#00d4d4', border: 'none', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
//           Back to Projects
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 40px', minHeight: '100vh' }}>
//       <div style={{ width: '100%', maxWidth: '800px' }}>

//         {/* Back button */}
//         <button
//           onClick={() => navigate(-1)}
//           style={{ marginBottom: '30px', padding: '10px 24px', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', borderRadius: '50px', fontWeight: 'bold', cursor: 'pointer' }}>
//           ← Back
//         </button>

//         {/* Image */}
//         <img
//           src={project.image}
//           alt={project.title}
//           style={{ width: '100%', height: '320px', objectFit: 'cover', borderRadius: '16px', marginBottom: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
//         />

//         {/* Content */}
//         <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '16px', padding: '40px' }}>

//           <h1 style={{ fontFamily: 'Lora, serif', fontSize: '2.2rem', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
//             {project.title}
//           </h1>

//           <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: '1.8', marginBottom: '30px' }}>
//             {project.description}
//           </p>

//           {/* Tech */}
//           <h3 style={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '12px' }}>
//             🛠 Technologies Used:
//           </h3>
//           <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
//             {project.tech.map((t, i) => (
//               <span key={i} style={{ padding: '8px 18px', backgroundColor: '#00d4d4', color: '#0a2a30', borderRadius: '50px', fontWeight: 'bold', fontSize: '0.9rem' }}>
//                 {t}
//               </span>
//             ))}
//           </div>

//           {/* Links */}
//           <div style={{ display: 'flex', gap: '16px' }}>
//             <a href={project.github} style={{ padding: '12px 28px', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none' }}>
//               🐙 GitHub
//             </a>
//             <a href={project.live} style={{ padding: '12px 28px', backgroundColor: '#00d4d4', color: '#0a2a30', borderRadius: '50px', fontWeight: 'bold', textDecoration: 'none' }}>
//               🌐 Live Demo
//             </a>
//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default ProjectDetails
// import { Routes, Route } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Home from './pages/Home'
// import About from './components/About'
// import Projects from './components/Projects'
// import ProjectDetails from './pages/ProjectDetails'
// import Resume from './components/Resume'
// import Contact from './components/Contact'

// function App() {
//   const appStyle = { minHeight: '100vh', backgroundColor: '#0f172a' }
//   const footerStyle = { textAlign: 'center', padding: '24px', color: 'rgba(226,232,240,0.4)', fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.06)' }

//   return (
//     <div style={appStyle}>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/projects" element={<Projects />} />
//         <Route path="/projects/:id" element={<ProjectDetails />} />
//         <Route path="/resume" element={<Resume />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//       <footer style={footerStyle}>
//         © 2025 Marlene Uwamahoro. All rights reserved.
//       </footer>
//     </div>
//   )
// }