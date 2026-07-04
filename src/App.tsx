import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300">
      <Navbar />
      
      <main>
        <Hero />

        
        <About />
        
        <section id="experience" className="min-h-screen flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight">Experience Section</h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">Coming soon</p>
          </div>
        </section>
        
        <section id="projects" className="min-h-screen flex items-center justify-center py-20 bg-slate-100/50 dark:bg-slate-900/20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight">Projects Section</h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">Coming soon</p>
          </div>
        </section>
        
        <Skills />
        
        <section id="testimonials" className="min-h-screen flex items-center justify-center py-20 bg-slate-100/50 dark:bg-slate-900/20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight">Testimonials Section</h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">Coming soon</p>
          </div>
        </section>
        
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight">Contact Section</h1>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">Coming soon</p>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} Alex Rivera. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
