
import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export const AtmosphericFeather: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Scroll mapping: 
  // Moves 120px vertically and 15px horizontally over the first 40% of the page
  const y = useTransform(scrollYProgress, [0, 0.4], [0, 120]);
  const x = useTransform(scrollYProgress, [0, 0.4], [0, 15]);
  
  // Fades out completely as the user moves deeper into the site
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [0.08, 0.08, 0]);

  // Accessibility: Do not render if reduced motion is preferred
  if (shouldReduceMotion) return null;

  return (
    <motion.div
      style={{ y, x, opacity }}
      className="fixed top-[15%] right-[10%] w-32 h-32 pointer-events-none z-[-1] select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full blur-[1px]"
      >
        <path
          d="M20 80C20 80 35 75 45 60C55 45 60 20 80 15C65 25 60 50 50 65C40 80 20 80 20 80Z"
          fill="url(#feather-gradient)"
        />
        <defs>
          <linearGradient id="feather-gradient" x1="20" y1="80" x2="80" y2="15" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EC4899" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
};
