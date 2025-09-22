import './App.css';
import Home from './components/Home';
import Hotbar from './components/Hotbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App bg-gray-900 min-h-screen overflow-y-scroll pb-20">
      <Home />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Resume />
      <Contact />
      <Hotbar />
    </div>
  );
}

export default App;