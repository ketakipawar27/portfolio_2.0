import React from 'react';
import { motion } from 'framer-motion';
import { BaseComponentProps } from '../../types';
import { BUTTON_HOVER, BUTTON_TAP } from '../../constants/animations';

interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button',
  ariaLabel
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center gap-2 outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-accent-violet focus-visible:ring-offset-2 select-none";
  
  const variants = {
    primary: "bg-gradient-to-r from-accent-rose to-accent-violet text-white shadow-lg shadow-accent-rose/10 hover:shadow-accent-rose/30",
    secondary: "border border-border-subtle bg-transparent text-text-secondary hover:border-accent-rose/50 hover:text-text-primary hover:bg-white/[0.02]",
  };

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      whileHover={BUTTON_HOVER}
      whileTap={BUTTON_TAP}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};
