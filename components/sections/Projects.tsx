import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../../types';
import { Heading, Text } from '../ui/Typography';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { FADE_UP_ITEM, STAGGER_CONTAINER, STANDARD_VIEWPORT, CARD_HOVER } from '../../constants/animations';

interface Project {
  title: string;
  label?: string;
  description: string;
  tech: string[];
  github?: string;
  category: 'Full Stack' | 'AI & Python' | 'Android' | 'Security';
  isFeatured?: boolean;
}

const projects: Project[] = [
  {
    title: "AI Threat Detection System",
    label: "Final-Year Flagship Project",
    description: "A comprehensive AI-driven security monitoring platform designed to detect, classify, and alert on potential cyber threats in real-time. Features a robust dashboard for threat visualization and incident response management.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Django REST Framework", "PostgreSQL", "Machine Learning"],
    github: "ketakipawar27/unveilthreatai",
    category: "Security",
    isFeatured: true
  },
  {
    title: "E-Book Store Website",
    description: "Full-stack e-commerce web application with secure payment integration and user account management.",
    tech: ["Django", "HTML", "CSS", "Razorpay", "MySQL"],
    github: "#",
    category: "Full Stack"
  },
  {
    title: "Attendance Management System (RFID)",
    description: "Automated tracking system with admin dashboard and RFID hardware integration for academic environments.",
    tech: ["Django", "Python", "HTML", "CSS", "SQLite"],
    github: "#",
    category: "Full Stack"
  },
  {
    title: "HealthBot",
    description: "Conversational AI chatbot for medical and wellness queries with secure session handling and chat history.",
    tech: ["Python", "Streamlit", "LLM APIs"],
    github: "ketakipawar27/healthbot",
    category: "AI & Python"
  },
  {
    title: "Credit Card Fraud Detection",
    description: "Machine learning model trained on real-world transaction data to classify and visualize fraudulent activities.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn"],
    github: "#",
    category: "AI & Python"
  },
  {
    title: "Cricbuzz Live Android App",
    description: "Android application for real-time cricket scores and match statistics with a modern, smooth UI.",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "REST APIs"],
    github: "ketakipawar27/cricbuzz-live-android",
    category: "Android"
  },
  {
    title: "Hostel Management",
    description: "A complete web-based Hostel Management System built using JSP, Servlets, and MySQL, designed to digitalize hostel operations such as student registration, room allocation, complaints, feedback, and admin monitoring. This project was developed as a Java EE (J2EE) based web application and runs on Apache Tomcat.",
    tech: ["Java", "JSP", "MySQL"],
    github: "ketakipawar27/hostel_management",
    category: "Full Stack"
  }
];

const ProjectCard: React.FC<{ project: Project; featured?: boolean }> = ({ project, featured }) => {
  // Flagship project hover is slightly stronger but still professional
  const customHover = featured 
    ? { ...CARD_HOVER, y: -6, borderColor: 'rgba(236, 72, 153, 0.4)' } 
    : CARD_HOVER;

  return (
    <motion.div 
      variants={FADE_UP_ITEM} 
      className={featured ? "w-full mb-12" : "h-full"}
    >
      <Card 
        className={`h-full flex flex-col relative overflow-hidden group transition-all duration-300 
          ${featured 
            ? 'p-8 md:p-12 border-accent-rose/30 ring-1 ring-accent-rose/5 bg-gradient-to-br from-background-card via-background-card to-accent-rose/[0.01]' 
            : 'gap-6 border-border-subtle/50'
          }`}
        whileHover={customHover}
      >
        {/* Subtle Background Glow for Featured Project */}
        {featured && (
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent-rose/5 blur-[100px] pointer-events-none group-hover:bg-accent-rose/10 transition-colors duration-500" />
        )}
        
        <div className={`flex flex-col ${featured ? 'gap-6' : 'gap-4'}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              {project.label && (
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-rose opacity-60" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-accent-rose font-black">
                    {project.label}
                  </span>
                </div>
              )}
              <Heading level={featured ? 2 : 3} className={`!mb-0 ${featured ? 'text-3xl md:text-4xl tracking-tight' : ''}`}>
                {project.title}
              </Heading>
            </div>
            <div className="flex items-center gap-3">
               {featured && (
                 <span className="hidden sm:block px-3 py-1 rounded-full bg-accent-rose text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-accent-rose/10">
                    Featured
                 </span>
               )}
               <span className="px-3 py-1 rounded-full bg-accent-violet/10 border border-accent-violet/20 text-accent-violet text-[10px] font-bold uppercase tracking-wider">
                 {project.category}
               </span>
            </div>
          </div>

          <Text variant="secondary" className={featured ? "text-lg md:text-xl max-w-4xl leading-relaxed text-text-primary/90" : "text-sm"}>
            {project.description}
          </Text>
        </div>

        <div className={`flex flex-wrap gap-2 ${featured ? 'mt-8' : 'mt-4'}`}>
          {project.tech.map((t) => (
            <span key={t} className={`px-2.5 py-1.5 rounded-lg bg-background border border-border-subtle text-text-muted font-mono ${featured ? 'text-xs' : 'text-[11px]'}`}>
              {t}
            </span>
          ))}
        </div>

        <div className={`mt-auto flex items-center justify-between ${featured ? 'pt-10' : 'pt-4'}`}>
          <Button 
            variant={featured ? "primary" : "secondary"}
            className={featured ? "!px-10 !py-4" : "!py-2 !px-4 text-xs"} 
            onClick={() => window.open(project.github === '#' ? '#' : `https://github.com/${project.github}`, '_blank')}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
            View Code
          </Button>
          
          {featured && (
            <div className="flex items-center gap-4 text-text-muted">
              <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Academic Flagship</span>
              <div className="w-8 h-px bg-border-subtle" />
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export const Projects: React.FC<SectionProps> = ({ id }) => {
  const featuredProject = projects.find(p => p.isFeatured);
  const otherProjects = projects.filter(p => !p.isFeatured);

  return (
    <section id={id} className="py-32 border-t border-border-subtle/30">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={STANDARD_VIEWPORT}
        variants={STAGGER_CONTAINER}
        className="flex flex-col gap-12"
      >
        <motion.div variants={FADE_UP_ITEM}>
          <Text variant="muted" className="text-accent-rose font-bold mb-2">Portfolio Showcase</Text>
          <Heading level={2}>Engineering Projects</Heading>
        </motion.div>

        {/* Featured Project Section - Full Width Flagship Layout */}
        {featuredProject && (
          <div className="w-full">
            <ProjectCard project={featuredProject} featured />
          </div>
        )}

        {/* Other Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <ProjectCard key={idx} project={project} />
          ))}
        </div>

        <motion.div variants={FADE_UP_ITEM} className="flex flex-col items-center gap-6 mt-8">
          <div className="px-6 py-3 rounded-2xl bg-background-card/40 border border-border-subtle/50">
            <Text variant="muted" className="text-center text-[10px] md:text-xs italic tracking-widest uppercase opacity-60">
              Technical Stack Focus: Django • Python • React • SQL • AI/ML
            </Text>
          </div>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
