import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface GlassCardProps extends Omit<HTMLMotionProps<'section'>, 'children'> {
  children: ReactNode;
  /** Adds a gentle hover lift — use for cards that are themselves interactive */
  interactive?: boolean;
  padding?: 'md' | 'lg';
  as?: 'section' | 'article' | 'div';
}

export function GlassCard({ children, interactive, padding = 'md', as = 'section', className = '', ...rest }: GlassCardProps) {
  const reduced = useReducedMotion();
  const Comp = motion[as] as typeof motion.section;
  return (
    <Comp
      className={`glass rounded-card ${padding === 'lg' ? 'p-6 sm:p-8' : 'p-5 sm:p-6'} ${interactive ? 'transition-shadow hover:shadow-lift' : ''} ${className}`}
      whileHover={interactive && !reduced ? { y: -3 } : undefined}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
