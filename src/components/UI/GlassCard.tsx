import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function GlassCard({ children, className = '', hover = true, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay }}
      className={`glass rounded-2xl p-8 transition-all duration-300 ${
        hover ? 'glass-hover hover:scale-[1.02] hover:shadow-lg hover:shadow-accent/5' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
