import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, ExternalLink, BookOpen, Clock, Presentation } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import { selfPacedData } from './SelfPacedData';

export default function SelfPaced() {
  const [activeDomain, setActiveDomain] = useState("Frontend Engineer");
  const [activeLevel, setActiveLevel] = useState("Beginner");

  const domains = Object.keys(selfPacedData);
  const levels = ["Beginner", "Medium", "Advanced"];

  const currentData = selfPacedData[activeDomain][activeLevel];

  return (
    <div className="space-y-8 pb-12 w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold font-heading text-white mb-2 flex items-center gap-3">
           <Presentation className="w-8 h-8 text-cyan-400" /> Self-Paced Learnings
        </h1>
        <p className="text-gray-400">Master new skills with curated courses, categorized by domain and level.</p>
      </div>

      {/* Domain Navigation */}
      <div className="flex overflow-x-auto pb-4 gap-3 scrollbar-hide">
        {domains.map((domain) => (
          <button
            key={domain}
            onClick={() => setActiveDomain(domain)}
            className={`px-6 py-3 rounded-full whitespace-nowrap font-medium transition-all duration-300 ${
              activeDomain === domain
                ? 'bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                : 'bg-[#1A1A24] text-gray-400 border border-[var(--color-border-glass)] hover:bg-[#222230] hover:text-gray-200'
            }`}
          >
            {domain}
          </button>
        ))}
      </div>

      {/* Level Tabs */}
      <div className="flex border-b border-[var(--color-border-glass)] mb-8">
        {levels.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setActiveLevel(lvl)}
            className={`flex-1 py-4 text-center font-medium transition-all relative ${
              activeLevel === lvl ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {lvl}
            {activeLevel === lvl && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeDomain}-${activeLevel}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="space-y-12"
        >
          {/* Videos Grid */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6 font-heading flex items-center gap-2">
              <PlayCircle className="w-6 h-6 text-indigo-400" /> Video Tutorials
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentData.videos.map((vid) => (
                <GlassCard key={vid.id} hoverEffect className="!p-5 flex flex-col group border-[var(--color-border-glass)] hover:border-indigo-500/30">
                  <div className="flex-1">
                    <h4 className="text-white font-medium text-lg leading-snug group-hover:text-indigo-400 transition-colors mb-4">
                      {vid.title}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                      <Clock className="w-4 h-4" /> {vid.duration}
                    </div>
                  </div>
                  <a
                    href={vid.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl text-center text-sm font-medium text-gray-300 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition-all flex items-center justify-center gap-2"
                  >
                    Watch on YouTube <ExternalLink className="w-4 h-4" />
                  </a>
                </GlassCard>
              ))}
            </div>
          </section>

          {/* Reading Materials */}
          <section>
            <h3 className="text-xl font-bold text-white mb-6 font-heading flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-cyan-400" /> Study References
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentData.links.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
                  <GlassCard hoverEffect className="!p-5 flex items-center justify-between group border-[var(--color-border-glass)] hover:border-cyan-500/30 bg-[#1A1A24] hover:bg-[#1f1f2e]">
                    <span className="text-gray-200 font-medium group-hover:text-cyan-400 transition-colors">{link.title}</span>
                    <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                  </GlassCard>
                </a>
              ))}
            </div>
          </section>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
