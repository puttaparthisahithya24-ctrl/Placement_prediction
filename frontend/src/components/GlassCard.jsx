import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', variant = 'default', hoverEffect = false, ...props }) {
  const baseClasses = 'glass-panel overflow-hidden';
  const hoverClasses = hoverEffect ? 'hover:scale-[1.01] hover:shadow-[0_8px_32px_rgba(6,182,212,0.15)] transition-all duration-300' : '';
  
  const variants = {
    default: 'p-6',
    paddingless: 'p-0',
    highlight: 'p-6 border-[var(--color-border-neon)] shadow-[0_0_15px_rgba(6,182,212,0.2)]',
  };

  return (
    <motion.div 
      className={`${baseClasses} ${variants[variant]} ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
