
import React from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';
import { QuickContact } from './components/sections/QuickContact';

const App: React.FC = () => {
  return (
    <MainLayout>
      <Hero id="home" />
      <About id="about" />
      <Skills id="skills" />
      <Projects id="projects" />
      <Experience id="experience" />
      <Resume id="resume" />
      <Contact id="contact" />
      <QuickContact id="quick-contact" />
      
      <footer className="py-20 border-t border-border-subtle mt-20 flex flex-col items-center gap-4">
        <p className="text-center text-text-muted text-sm font-mono tracking-widest uppercase">
          Ketaki • Software Engineer Portfolio
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-accent-rose to-accent-violet rounded-full opacity-30" />
      </footer>
    </MainLayout>
  );
};

export default App;
