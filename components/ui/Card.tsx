import React from 'react';
import { motion } from 'framer-motion';
import { BaseComponentProps } from '../../types';
import { CARD_HOVER } from '../../constants/animations';

export const Card: React.FC<BaseComponentProps & { whileHover?: any }> = ({ 
  children, 
  className = '',
  whileHover = CARD_HOVER
}) => {
  return (
    <motion.div
      whileHover={whileHover}
      className={`p-6 rounded-2xl bg-background-card border border-border-subtle transition-colors duration-300 shadow-lg shadow-black/20 ${className}`}
    >
      {children}
    </motion.div>
  );
};
