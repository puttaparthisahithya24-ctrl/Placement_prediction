import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function ProcessingScreen() {
  const [stage, setStage] = useState(0);
  const navigate = useNavigate();

  const stages = [
    { text: "Initializing AI models...", progress: 15 },
    { text: "Fetching GitHub commits and repos...", progress: 45 },
    { text: "Parsing your resume data...", progress: 75 },
    { text: "Running predictive analysis...", progress: 95 },
    { text: "Generating insights...", progress: 100 }
  ];

  useEffect(() => {
    // Sequence timing logic simulating backend loading
    const timer1 = setTimeout(() => setStage(1), 1200);
    const timer2 = setTimeout(() => setStage(2), 2500);
    const timer3 = setTimeout(() => setStage(3), 4000);
    const timer4 = setTimeout(() => setStage(4), 5500);
    const redirect = setTimeout(() => navigate('/dashboard'), 6500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(redirect);
    };
  }, [navigate]);

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#05050A] overflow-hidden relative">
      {/* Dynamic BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-cyan-500/5 animate-pulse-glow" />
      
      <div className="max-w-md w-full px-6 flex flex-col items-center relative z-10">
        
        {/* Spinner ring */}
        <div className="relative w-40 h-40 mb-10 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full animate-spin-slow text-indigo-500/20" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="30 10" />
          </svg>
          <svg className="absolute inset-0 w-full h-full animate-spin text-cyan-400/80 [animation-duration:3s]" viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
            <circle 
              cx="50" 
              cy="50" 
              r="40" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="4" 
              strokeDasharray="250" 
              strokeDashoffset={250 - (250 * stages[stage].progress) / 100}
              className="transition-all duration-700 ease-out" 
            />
          </svg>
          <div className="absolute inset-2 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 rounded-full blur-xl animate-pulse" />
          
          <div className="text-3xl font-bold font-heading text-white">
            {stages[stage].progress}%
          </div>
        </div>

        {/* Text */}
        <motion.div
           key={stage}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.4 }}
           className="text-center"
        >
          <h2 className="text-xl font-medium text-cyan-300 font-heading tracking-wide">
            {stages[stage].text}
          </h2>
        </motion.div>

        {/* Progress Bar Track */}
        <div className="w-full h-1 bg-[var(--color-border-glass)] rounded-full mt-8 overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${stages[stage].progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400"
          />
        </div>
      </div>
    </div>
  );
}
