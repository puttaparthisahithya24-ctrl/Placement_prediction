import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database, BrainCircuit, LineChart, LayoutTemplate, Briefcase, Users, ArrowLeft, MessageSquare, TerminalSquare, ShieldCheck, Zap } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import { useNavigate } from 'react-router-dom';

const productBasedCategories = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: '👉 Most important (arrays, trees, graphs, DP)',
    icon: Code2,
    color: 'text-yellow-400',
    bgLight: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]'
  },
  {
    id: 'system_design',
    title: 'System Design',
    description: '👉 Designing scalable systems (high-level + low-level)',
    icon: Server,
    color: 'text-blue-400',
    bgLight: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]'
  },
  {
    id: 'problem_solving',
    title: 'Problem Solving Ability',
    description: '👉 Logical thinking, optimization',
    icon: BrainCircuit,
    color: 'text-purple-400',
    bgLight: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]'
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: '👉 APIs, Node.js / Java / Python',
    icon: TerminalSquare,
    color: 'text-emerald-400',
    bgLight: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]'
  },
  {
    id: 'db_optimization',
    title: 'Database Optimization',
    description: '👉 SQL performance, indexing',
    icon: Database,
    color: 'text-cyan-400',
    bgLight: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]'
  },
  {
    id: 'clean_code',
    title: 'Clean Code & OOP Concepts',
    description: '👉 Clean Architecture, Interfaces, SOLID',
    icon: LayoutTemplate,
    color: 'text-pink-400',
    bgLight: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]'
  }
];

const serviceBasedCategories = [
  {
    id: 'basic_programming',
    title: 'Basic Programming',
    description: '👉 Any one language (Java/Python/C++)',
    icon: Code2,
    color: 'text-emerald-400',
    bgLight: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.2)]'
  },
  {
    id: 'communication',
    title: 'Communication Skills',
    description: '👉 Very important for client interaction',
    icon: MessageSquare,
    color: 'text-blue-400',
    bgLight: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]'
  },
  {
    id: 'aptitude',
    title: 'Aptitude & LR',
    description: '👉 Placement tests focus',
    icon: LineChart,
    color: 'text-purple-400',
    bgLight: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]'
  },
  {
    id: 'web_dev_basics',
    title: 'Web Dev Basics',
    description: '👉 HTML, CSS, JS (basic apps)',
    icon: LayoutTemplate,
    color: 'text-pink-400',
    bgLight: 'bg-pink-500/10',
    borderColor: 'border-pink-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.2)]'
  },
  {
    id: 'qa_testing',
    title: 'Software Testing / QA',
    description: '👉 SDLC, testing concepts',
    icon: ShieldCheck,
    color: 'text-yellow-400',
    bgLight: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.2)]'
  },
  {
    id: 'adaptability',
    title: 'Adaptability & Learning',
    description: '👉 Adaptability & Learning Ability',
    icon: Zap,
    color: 'text-cyan-400',
    bgLight: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/30',
    shadowColor: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]'
  }
];

export default function TestSelection() {
  const navigate = useNavigate();
  const [selectedTrack, setSelectedTrack] = useState(null);

  const handleTestClick = (categoryId) => {
    navigate(`/test-execution/${categoryId}`);
  };

  const renderTrackSelection = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-10">
      <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <GlassCard 
          hoverEffect={true} 
          className="h-full !p-10 group cursor-pointer border-indigo-500/30 hover:shadow-[0_0_40px_rgba(99,102,241,0.2)] flex flex-col justify-center items-center text-center transition-all"
          onClick={() => setSelectedTrack('product')}
        >
          <div className="w-24 h-24 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Briefcase className="w-12 h-12 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold font-heading text-white mb-4 group-hover:text-indigo-400 transition-colors">Product Based Track</h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Focus on heavy Algorithms, low-level System Design, advanced backend optimization, and core computer science problem solving.
          </p>
        </GlassCard>
      </motion.div>
      
      <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <GlassCard 
          hoverEffect={true} 
          className="h-full !p-10 group cursor-pointer border-emerald-500/30 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] flex flex-col justify-center items-center text-center transition-all"
          onClick={() => setSelectedTrack('service')}
        >
          <div className="w-24 h-24 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Users className="w-12 h-12 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-bold font-heading text-white mb-4 group-hover:text-emerald-400 transition-colors">Service Based Track</h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Focus on overall Aptitude, clear Communication, robust Web framework fundamentals, and broad adaptability across tech stacks.
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );

  const renderTestCategories = () => {
    const categories = selectedTrack === 'product' ? productBasedCategories : serviceBasedCategories;
    const trackName = selectedTrack === 'product' ? 'Product Based' : 'Service Based';

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => setSelectedTrack(null)}
          className="flex items-center gap-2 px-4 py-2 mb-8 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Tracks
        </button>

        <div className="mb-10 text-center md:text-left">
           <h2 className="text-3xl font-bold font-heading text-white mb-2">{trackName} Tests</h2>
           <p className="text-gray-400">Select a specific discipline within the {trackName.toLowerCase()} roadmap.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <GlassCard 
                  hoverEffect={true} 
                  className={`h-full !p-8 group cursor-pointer ${category.borderColor} ${category.shadowColor} transition-all duration-300 flex flex-col justify-center items-center text-center`}
                  onClick={() => handleTestClick(category.id)}
                >
                  <div className={`w-20 h-20 rounded-2xl ${category.bgLight} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`w-10 h-10 ${category.color}`} />
                  </div>
                  
                  <h3 className={`text-xl font-bold font-heading text-white mb-3 group-hover:${category.color} transition-colors`}>
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                  
                  <button className={`mt-auto px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white font-medium text-sm group-hover:bg-white/10 group-hover:${category.borderColor} transition-all`}>
                    Start Test
                  </button>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-12">
      {selectedTrack === null && (
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl font-bold font-heading text-white mb-3">Mock Test Selection</h1>
          <p className="text-gray-400 max-w-2xl">
            Choose a track and domain to begin your AI-generated mock interview assessment.
          </p>
        </div>
      )}

      {selectedTrack === null ? renderTrackSelection() : renderTestCategories()}
    </div>
  );
}
