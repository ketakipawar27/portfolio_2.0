
import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { SectionProps } from '../../types';
import { Heading, Text } from '../ui/Typography';
import { Button } from '../ui/Button';
import { FADE_UP_ITEM, STAGGER_CONTAINER } from '../../constants/animations';

export const Hero: React.FC<SectionProps> = ({ id }) => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  
  // Parallax: Container moves 15% of scroll speed, but only on desktop
  const yParallax = useTransform(scrollY, [0, 1000], [0, 150]);
  const y = shouldReduceMotion ? 0 : yParallax;

  return (
    <section 
      id={id} 
      className="min-h-screen flex items-center pt-24 pb-12 sm:pt-32 sm:pb-16 overflow-hidden relative outline-none"
      aria-label="Intro and Professional Summary"
      tabIndex={-1}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
        <motion.div 
          variants={STAGGER_CONTAINER}
          initial="initial"
          animate="animate"
          className="flex flex-col gap-6 z-10 text-center lg:text-left items-center lg:items-start"
        >
          <motion.div variants={FADE_UP_ITEM} className="w-full">
            <Text variant="muted" className="text-accent-rose font-bold mb-2 tracking-[0.2em] text-[10px] sm:text-sm uppercase">
              Software Engineer Portfolio
            </Text>
            <Heading level={1} className="!mb-0 leading-[1] sm:leading-[1.1] tracking-tight text-[2.75rem] sm:text-4xl md:text-6xl">
              Ketaki
            </Heading>
          </motion.div>

          <motion.div variants={FADE_UP_ITEM} className="w-full">
            <Heading level={2} className="text-accent-violet mb-4 text-lg sm:text-2xl md:text-3xl font-medium tracking-normal max-w-2xl mx-auto lg:mx-0 leading-tight">
              Full Stack & Python Developer | AI & Data Science (2026)
            </Heading>
            <Text variant="secondary" className="max-w-lg text-base sm:text-lg leading-snug sm:leading-relaxed mx-auto lg:mx-0 opacity-80">
              A final-year AI & Data Science student passionate about building clean, 
              scalable web applications using Python and modern web technologies.
            </Text>
          </motion.div>

          <motion.div 
            variants={FADE_UP_ITEM}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-4 mt-4 w-full max-w-[280px] sm:max-w-none"
          >
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-8"
              ariaLabel="Scroll to resume download section"
              onClick={() => {
                const el = document.getElementById('resume');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                  el.focus({ preventScroll: true });
                }
              }}
            >
              View Resumes
            </Button>
            <Button 
              variant="secondary" 
              className="w-full sm:w-auto"
              ariaLabel="Open GitHub profile in new tab" 
              onClick={() => window.open('https://github.com/ketakipawar27', '_blank')}
            >
              GitHub
            </Button>
            <Button 
              variant="secondary" 
              className="w-full sm:w-auto"
              ariaLabel="Open LinkedIn profile in new tab" 
              onClick={() => window.open('https://www.linkedin.com/in/ketaki-pawar-b3a073378/', '_blank')}
            >
              LinkedIn
            </Button>
          </motion.div>
        </motion.div>

        {/* Visual Container: Visible only on lg screens */}
        <motion.div 
          style={{ y }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative hidden lg:flex items-center justify-center"
          aria-hidden="true"
        >
          {/* Decorative ambient glows */}
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-96 h-96 rounded-full bg-accent-rose/20 blur-[100px]"
          />

          {/* Photo Frame */}
          <div className="relative z-10 p-6 glass rounded-[2.5rem] border-white/5 shadow-2xl overflow-hidden aspect-square flex items-center justify-center w-[400px]">
             <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
             
             <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/10">
                <img 
                  src="/profile.jpg" 
                  alt="Ketaki – Software Engineer"
                  className="w-full h-full object-cover grayscale-[30%] brightness-90 contrast-110"
                />
                
                {/* Subtle Lens/Tech Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-rose/10 via-transparent to-accent-violet/5 pointer-events-none" />
                <div className="absolute inset-4 border border-accent-rose/20 rounded-xl pointer-events-none" />
                
                {/* Subtle Grid Pattern Overlay */}
                <div 
                  className="absolute inset-0 opacity-[0.03] pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle, #F8FAFC 1px, transparent 1px)`,
                    backgroundSize: '24px 24px'
                  }}
                />
             </div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-3 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-text-muted font-bold">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-accent-rose/40 to-transparent" 
        />
      </motion.div>
    </section>
  );
};
