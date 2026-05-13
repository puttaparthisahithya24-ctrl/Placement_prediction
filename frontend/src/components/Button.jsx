import { motion } from 'framer-motion';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const baseClasses = 'relative font-medium rounded-xl px-6 py-3 transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden';
  
  const variants = {
    primary: 'bg-gradient-to-r from-[var(--color-primary-indigo)] to-[var(--color-primary-cyan)] text-white hover:shadow-[0_0_20px_var(--color-border-neon)]',
    secondary: 'bg-[var(--color-panel-glass)] text-gray-200 border border-[var(--color-border-glass)] hover:bg-[var(--color-panel-glass-hover)] hover:border-cyan-500/50 hover:text-cyan-400',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {/* Optional ripple or shine effect could be placed here inside the relative container */}
      <div className="absolute inset-0 bg-white/20 translate-y-full hover:translate-y-0 transition-transform duration-500 opacity-0 hover:opacity-100" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
