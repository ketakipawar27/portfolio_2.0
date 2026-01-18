import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../../types';
import { Heading, Text } from '../ui/Typography';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { FADE_UP_ITEM, STAGGER_CONTAINER, STANDARD_VIEWPORT } from '../../constants/animations';

interface ResumeOption {
  title: string;
  isPrimary?: boolean;
  link: string;
}

const resumes: ResumeOption[] = [
  {
    title: "Resume – Software Developer / Full-Stack / Intern",
    isPrimary: true,
    link: "https://drive.google.com/file/d/13JJBoJZ22BFCwGKD8DyTZwvwooC8lkZo/view?usp=drive_link"
  },
  {
    title: "Python / AI Resume",
    link: "https://drive.google.com/file/d/1HUpqZTbnpUVuXmd9uBd9_tTMseUW-QNR/view?usp=sharing"
  },
  {
    title: "Data / BI Resume",
    link: "https://drive.google.com/file/d/1-x56E6-5zq9zoTtQ07Eq_bkLMJACWHcC/view?usp=sharing"
  }
];

export const Resume: React.FC<SectionProps> = ({ id }) => {
  const primaryResume = resumes.find(r => r.isPrimary);
  const secondaryResumes = resumes.filter(r => !r.isPrimary);

  return (
    <section id={id} className="py-32 border-t border-border-subtle/30 bg-background/20">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={STANDARD_VIEWPORT}
        variants={STAGGER_CONTAINER}
        className="max-w-4xl mx-auto flex flex-col items-center gap-12"
      >
        <motion.div variants={FADE_UP_ITEM} className="text-center flex flex-col items-center">
          <Text variant="muted" className="text-accent-rose font-bold mb-2">Documents</Text>
          <Heading level={2}>Resume</Heading>
          <Text variant="secondary" className="max-w-lg mt-4 text-center">
            Download the version that best fits the role. The primary resume provides 
            a comprehensive overview of my full-stack and engineering capabilities.
          </Text>
        </motion.div>

        {primaryResume && (
          <motion.div variants={FADE_UP_ITEM} className="w-full">
            <Card className="border-accent-rose/40 bg-gradient-to-br from-background-card to-background p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group shadow-2xl shadow-accent-rose/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-rose/5 blur-3xl pointer-events-none" />
              
              <div className="flex flex-col gap-2 text-center md:text-left z-10">
                <span className="text-[10px] uppercase tracking-widest text-accent-rose font-bold">Recommended</span>
                <Heading level={3} className="!mb-0 text-2xl lg:text-3xl">
                  {primaryResume.title}
                </Heading>
                <Text variant="muted" className="text-sm font-mono tracking-tight">PDF Version • 2024 Release</Text>
              </div>

              <Button 
                variant="primary" 
                className="w-full md:w-auto h-fit px-8 py-4 text-lg font-bold group-hover:scale-105 transition-transform"
                onClick={() => window.open(primaryResume.link, '_blank')}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download
              </Button>
            </Card>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {secondaryResumes.map((resume, idx) => (
            <motion.div key={idx} variants={FADE_UP_ITEM}>
              <Card className="h-full p-6 flex flex-col gap-6 group hover:border-accent-violet/30 transition-colors bg-background-card/50">
                <div className="flex flex-col gap-1">
                  <Heading level={3} className="!mb-0 text-lg group-hover:text-accent-violet transition-colors">
                    {resume.title}
                  </Heading>
                  <Text variant="muted" className="text-xs uppercase tracking-widest">Specialized track</Text>
                </div>
                
                <Button 
                  variant="secondary" 
                  className="w-full !py-2.5 text-sm font-medium border-border-subtle group-hover:border-accent-violet/50"
                  onClick={() => window.open(resume.link, '_blank')}
                >
                  Get PDF
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div variants={FADE_UP_ITEM} className="flex justify-center mt-4">
           <div className="h-px w-24 bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
