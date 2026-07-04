import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Testimonials } from './sections/Testimonials';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300">
      <Navbar />
      
      <main>
        <Hero />

        
        <About />
        
        <Experience />
        
        <Projects />
        
        <Skills />
        
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
