
import React from 'react';
import { motion, useScroll, useTransform, useReducedMotion, MotionStyle } from 'framer-motion';

const FeatherElement: React.FC<{
  initialTop: string;
  initialSide: 'left' | 'right';
  sideOffset: string;
  driftRange: number;
  fallRange: number;
  rotationRange: number;
  fadeStart: number;
  fadeEnd: number;
  scale?: number;
}> = ({
  initialTop,
  initialSide,
  sideOffset,
  driftRange,
  fallRange,
  rotationRange,
  fadeStart,
  fadeEnd,
  scale = 1
}) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, fallRange]);
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [0, driftRange, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-rotationRange, rotationRange]);
  const opacity = useTransform(scrollYProgress, [0, fadeStart, fadeEnd], [0.06, 0.06, 0]);

  const style: MotionStyle = {
    position: 'fixed',
    top: initialTop,
    [initialSide]: sideOffset,
    width: '120px',
    height: '120px',
    pointerEvents: 'none',
    zIndex: -1,
    opacity,
    scale,
  };

  return (
    <motion.div style={{ ...style, y, x, rotate }}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full blur-[1px]">
        <path d="M10 80C10 80 30 70 45 40C60 10 90 5 90 5C90 5 80 30 60 55C40 80 10 80 10 80Z" fill="url(#f-grad)" />
        <defs>
          <linearGradient id="f-grad" x1="10" y1="80" x2="90" y2="5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94A3B8" stopOpacity="0.8" />
            <stop offset="1" stopColor="#F8FAFC" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
};

export const NaturalFeather: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <FeatherElement initialTop="20%" initialSide="right" sideOffset="10%" driftRange={-20} fallRange={180} rotationRange={10} fadeStart={0.3} fadeEnd={0.6} />
      <FeatherElement initialTop="50%" initialSide="left" sideOffset="5%" driftRange={15} fallRange={140} rotationRange={5} fadeStart={0.2} fadeEnd={0.5} scale={0.7} />
    </div>
  );
};
