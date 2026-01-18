import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../../types';
import { Heading, Text } from '../ui/Typography';
import { Card } from '../ui/Card';
import { FADE_UP_ITEM, STAGGER_CONTAINER, STANDARD_VIEWPORT } from '../../constants/animations';

interface ContactMethod {
  label: string;
  value: string;
  link: string;
  icon: React.ReactNode;
}

const contactMethods: ContactMethod[] = [
  {
    label: "Email",
    value: "ketakipawar877@gmail.com",
    link: "mailto:ketakipawar877@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    label: "LinkedIn",
    value: "Ketaki Pawar",
    link: "https://www.linkedin.com/in/ketaki-pawar-b3a073378/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    )
  },
  {
    label: "GitHub",
    value: "github.com/ketakipawar27",
    link: "https://github.com/ketakipawar27",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    )
  }
];

export const Contact: React.FC<SectionProps> = ({ id }) => {
  return (
    <section id={id} className="py-32 border-t border-border-subtle/30">
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={STANDARD_VIEWPORT}
        variants={STAGGER_CONTAINER}
        className="max-w-4xl mx-auto flex flex-col gap-16"
      >
        <motion.div variants={FADE_UP_ITEM} className="text-center">
          <Text variant="muted" className="text-accent-rose font-bold mb-2">Reach Out</Text>
          <Heading level={2}>Contact</Heading>
          <Text variant="secondary" className="max-w-lg mx-auto mt-4">
            Feel free to reach out for career opportunities, technical discussions, or professional networking.
          </Text>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactMethods.map((method, idx) => (
            <motion.div key={idx} variants={FADE_UP_ITEM}>
              <a 
                href={method.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="block h-full group"
              >
                <Card className="h-full flex flex-col items-center gap-4 p-8 group-hover:border-accent-rose/50 transition-all text-center">
                  <div className="w-12 h-12 rounded-2xl bg-accent-rose/10 flex items-center justify-center text-accent-rose group-hover:scale-110 group-hover:bg-accent-rose group-hover:text-white transition-all duration-300">
                    {method.icon}
                  </div>
                  <div className="flex flex-col gap-1">
                    <Text variant="muted" className="text-[10px] uppercase tracking-widest font-bold">
                      {method.label}
                    </Text>
                    <Text variant="body" className="font-medium text-sm lg:text-base break-all">
                      {method.value}
                    </Text>
                  </div>
                </Card>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div variants={FADE_UP_ITEM} className="flex flex-col items-center gap-8 pt-8">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-background-card border border-border-subtle">
              <svg className="w-4 h-4 text-accent-violet" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <Text variant="body" className="text-sm font-medium">India / Pune</Text>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-accent-violet/10 blur-2xl rounded-full" />
            <div className="relative px-8 py-4 glass border border-accent-violet/20 rounded-2xl shadow-xl shadow-accent-violet/5">
              <Text variant="body" className="text-center font-semibold text-accent-violet tracking-wide uppercase text-xs">
                Open to internships and entry-level software roles
              </Text>
            </div>
          </div>

          <div className="h-px w-32 bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};
