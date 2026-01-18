
import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { BaseComponentProps } from '../../types';
import { Navbar } from './Navbar';
import { FADE_IN } from '../../constants/animations';
import { ScrollProgress } from '../ui/ScrollProgress';
import { NaturalFeather } from '../ui/NaturalFeather';

export const MainLayout: React.FC<BaseComponentProps> = ({ children, className = '' }) => {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-screen bg-background text-text-primary selection:bg-accent-rose/30 selection:text-white ${className}`}>
        <ScrollProgress />
        <NaturalFeather />
        
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-accent-rose focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-rose"
        >
          Skip to content
        </a>

        <Navbar />
        
        <motion.main 
          id="main-content"
          initial="initial"
          animate="animate"
          variants={FADE_IN}
          className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 pb-24 md:pb-0 outline-none"
          tabIndex={-1}
        >
          {children}
        </motion.main>
      </div>
    </MotionConfig>
  );
};
