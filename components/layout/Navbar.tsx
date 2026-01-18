
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_ITEM_TAP } from '../../constants/animations';

// Full links for desktop as per existing layout
const desktopLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

// Specific items for mobile bottom nav
const bottomNavItems = [
  { name: 'Home', href: '#home', label: 'Go to home', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  )},
  { name: 'About', href: '#about', label: 'About me', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  )},
  { name: 'Skills', href: '#skills', label: 'Technical skills', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  )},
  { name: 'Projects', href: '#projects', label: 'Portfolio projects', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  )},
  { name: 'Contact', href: '#contact', label: 'Contact information', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  )},
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = desktopLinks.map(l => l.href.substring(1));
    
    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const target = document.getElementById(targetId);
    
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update focus to the target element for screen readers
      target.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-[50] transition-all duration-300 ${scrolled ? 'glass py-3 shadow-xl' : 'bg-transparent py-6'}`}
      >
        <nav className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 flex items-center justify-between flex-nowrap" aria-label="Desktop Navigation">
          <motion.a 
            href="#home" 
            onClick={(e) => handleClick(e, '#home')} 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Ketaki - Software Engineer Portfolio"
            className="group relative focus-visible:ring-2 focus-visible:ring-accent-rose focus-visible:ring-offset-2 rounded-lg outline-none whitespace-nowrap px-1"
          >
            <span className="text-xl font-bold bg-gradient-to-r from-accent-rose to-accent-violet bg-clip-text text-transparent uppercase tracking-wider">
              Ketaki
            </span>
          </motion.a>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 flex-nowrap h-10">
            {desktopLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative text-sm font-semibold tracking-wide transition-colors duration-200 outline-none focus-visible:text-accent-rose focus-visible:ring-2 focus-visible:ring-accent-rose/20 rounded-md px-2 py-1 whitespace-nowrap ${isActive ? 'text-accent-rose' : 'text-text-secondary hover:text-accent-rose'}`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div 
                      layoutId="desktopActive"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-rose rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      </header>

      <nav 
        className="md:hidden fixed bottom-0 left-0 right-0 z-[60] glass border-t border-white/5 pb-safe" 
        aria-label="Mobile Bottom Navigation"
      >
        <div className="flex items-center justify-around px-4 py-3">
          {bottomNavItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                whileTap={NAV_ITEM_TAP}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center gap-1 flex-1 relative transition-colors duration-200 outline-none focus-visible:text-accent-rose ${isActive ? 'text-accent-rose' : 'text-text-muted hover:text-text-secondary'}`}
              >
                <div className="relative">
                  {item.icon}
                  {isActive && (
                    <motion.div 
                      layoutId="activeGlow"
                      className="absolute inset-0 bg-accent-rose/20 blur-md rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-tighter">
                  {item.name}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 w-1 h-1 bg-accent-rose rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
