import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  icon?: ReactNode;
  href?: string;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  href,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 font-semibold rounded-full transition-all duration-300 cursor-pointer select-none';

  const variants = {
    primary:
      'bg-accent hover:bg-accent-light text-white shadow-lg shadow-accent/25 hover:shadow-accent/40 hover:scale-105',
    outline:
      'border-2 border-accent/60 text-accent-light hover:bg-accent/10 hover:border-accent hover:scale-105',
    ghost:
      'text-text-secondary hover:text-text-primary hover:bg-white/5',
  };

  const sizes = {
    sm: 'px-6 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-12 py-4.5 text-lg',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={classes}
        whileTap={{ scale: 0.95 }}
      >
        {icon}
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} whileTap={{ scale: 0.95 }} {...(props as any)}>
      {icon}
      {children}
    </motion.button>
  );
}
