
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './components/About'
import Projects from './components/Projects'
import Resume from './components/Resume'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Home />
        <About />
        <Resume />
        <Projects />
        <Contact />
      </main>

      <footer className="footer">
        © 2026 Marlene Uwamahoro. All rights reserved.
      </footer>
    </div>
  )
}

export default App
