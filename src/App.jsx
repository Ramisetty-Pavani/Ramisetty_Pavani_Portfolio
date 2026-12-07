
import { useState } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Blogs from './sections/Blogs';
import Contact from './sections/Contact';

import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');

  return (
    <div className={`app ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blogs />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
