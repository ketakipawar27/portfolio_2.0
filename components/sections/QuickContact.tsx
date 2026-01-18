
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../../types';
import { Heading, Text } from '../ui/Typography';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { FADE_UP_ITEM, STAGGER_CONTAINER, STANDARD_VIEWPORT } from '../../constants/animations';

export const QuickContact: React.FC<SectionProps> = ({ id }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quick Contact Submission Placeholder:', formData);
    // Simple mock feedback for users
    alert('Thank you for your message! This is a demo submission.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id={id} className="py-24 border-t border-border-subtle/30 bg-background/10 outline-none" tabIndex={-1}>
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={STANDARD_VIEWPORT}
        variants={STAGGER_CONTAINER}
        className="max-w-2xl mx-auto flex flex-col gap-10"
      >
        <motion.div variants={FADE_UP_ITEM} className="text-center">
          <Heading level={2}>Quick Contact</Heading>
          <Text variant="secondary">
            Send a brief message directly if you prefer.
          </Text>
        </motion.div>

        <motion.div variants={FADE_UP_ITEM}>
          <Card className="p-8 md:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" aria-labelledby={`${id}-heading`}>
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-sm font-semibold text-text-secondary">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-rose transition-all placeholder:text-text-muted/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background-card"
                  placeholder="Your full name"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-sm font-semibold text-text-secondary">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-rose transition-all placeholder:text-text-muted/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background-card"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-text-secondary">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-background border border-border-subtle rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-rose transition-all resize-none placeholder:text-text-muted/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background-card"
                  placeholder="How can I help you today?"
                />
              </div>

              <Button type="submit" variant="primary" className="mt-2 py-4" ariaLabel="Send message">
                Send Message
              </Button>
            </form>
            
            <div className="mt-6 pt-6 border-t border-border-subtle/50">
              <Text variant="muted" className="text-center text-[11px] leading-relaxed italic">
                Form submission is currently a demonstration placeholder.
              </Text>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
};
