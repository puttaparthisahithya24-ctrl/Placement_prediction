import { motion } from 'framer-motion';
import Button from '../../components/Button';
import GlassCard from '../../components/GlassCard';
import { Bot, Code2, FileBox, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const features = [
    { icon: Bot, title: 'AI Prediction', description: 'Advanced ML models trained on thousands of placement records evaluate your profile.' },
    { icon: Code2, title: 'GitHub Analytics', description: 'Deep analysis of your repositories, commit history, and coding languages.' },
    { icon: FileBox, title: 'Smart Resume Parser', description: 'Extracts skills and experiences automatically from your PDF.' },
    { icon: Trophy, title: 'Skill Roadmap', description: 'Personalized learning paths targeting exact weaknesses holding you back.' }
  ];

  return (
    <div className="w-full relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 pt-8 pb-20 text-center relative">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold font-heading mb-6 tracking-tight leading-tight"
        >
          Predict Your <br />
          <span className="text-gradient">Placement</span> Before It Happens.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Combine your CGPA, GitHub activity, resume content, and test scores to generate an accurate readiness forecast, predicted salary range, and custom roadmap.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/auth">
            <Button variant="primary" className="w-full sm:w-auto py-4 px-8 text-lg font-semibold h-14">
              Get Started Now  
            </Button>
          </Link>
          <Button variant="secondary" className="w-full sm:w-auto py-4 px-8 text-lg font-semibold h-14">
            View Live Demo
          </Button>
        </motion.div>
      </section>

      {/* Interactive Floating Dashboard Preview Fragment */}
      <section className="max-w-5xl mx-auto px-4 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative animate-float"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur opacity-30" />
          <GlassCard className="relative p-2 rounded-3xl pb-0">
             <div className="bg-[#05050A] rounded-2xl overflow-hidden border border-[var(--color-border-glass)] shadow-2xl">
               {/* Mock Window Header */}
               <div className="h-8 bg-white/5 border-b border-[var(--color-border-glass)] flex items-center px-4 gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-400" />
                 <div className="w-3 h-3 rounded-full bg-yellow-400" />
                 <div className="w-3 h-3 rounded-full bg-green-400" />
               </div>
               {/* Mock Content */}
               <div className="h-64 md:h-96 w-full p-8 flex flex-col items-center justify-center bg-grid-white/[0.02]">
                 <div className="w-32 h-32 rounded-full border-4 border-dashed border-cyan-500/50 flex items-center justify-center animate-spin-slow mb-4">
                   <Bot className="w-12 h-12 text-cyan-400" />
                 </div>
                 <h2 className="text-2xl font-bold neon-border p-4 rounded-xl text-cyan-300">
                   Placement Probability: 89%
                 </h2>
               </div>
             </div>
          </GlassCard>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-24 border-t border-[var(--color-border-glass)] relative">
        <div className="text-center mb-16">
           <h2 className="text-4xl font-bold mb-4 font-heading text-white">The Engine Behind Your Success</h2>
           <p className="text-gray-400">Our machine learning models analyze 4 dimensions of your academic profile.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i}
              >
                <GlassCard hoverEffect={true} className="h-full">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center border border-indigo-500/30 mb-6">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  );
}
