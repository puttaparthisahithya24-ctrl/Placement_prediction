import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from './Button';
import { BrainCircuit } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 w-full z-50 glass-panel !rounded-none !border-x-0 !border-t-0 p-4"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <BrainCircuit className="w-8 h-8 text-cyan-400 group-hover:text-indigo-400 transition-colors" />
            <div className="absolute inset-0 blur-md bg-cyan-400/50 group-hover:bg-indigo-400/50 -z-10 rounded-full transition-all" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400">
            Placement<span className="text-cyan-400">Predictor</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 items-center">
            <Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors">Home</Link>
            <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors">Features</a>
          </div>

          <div className="flex gap-4">
            {!isAuthPage ? (
              <Link to="/login">
                <Button variant="primary" className="py-2 px-6">
                  Get Started <span className="text-xl ml-1 leading-none">›</span>
                </Button>
              </Link>
            ) : (
              <Link to="/">
                <Button variant="ghost" className="py-2 px-6">Back to Home</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
