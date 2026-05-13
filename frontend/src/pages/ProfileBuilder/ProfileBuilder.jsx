import { useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import Button from '../../components/Button';
import GlassCard from '../../components/GlassCard';
import { GraduationCap, Code2, FileUp, Trophy, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';

export default function ProfileBuilder() {
  const { user } = useContext(AuthContext);
  const [currentStep, setCurrentStep] = useState(0);
  const [resumeFile, setResumeFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dbGithubUrl, setDbGithubUrl] = useState(user?.githubProfile || "");
  const [dbMockScore, setDbMockScore] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch fresh data from DB on load to circumvent stale context cache
    const fetchFreshProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/auth/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.githubProfile) {
            setDbGithubUrl(data.githubProfile);
          }
          if (data.mockTestScores && data.mockTestScores.length > 0) {
            // Get the most recent mock test score
            const latestScore = data.mockTestScores[data.mockTestScores.length - 1].score;
            setDbMockScore(latestScore);
          }
        }
      } catch (err) {
        console.error("Failed to fetch fresh profile from DB", err);
      }
    };
    fetchFreshProfile();
  }, []);

  const steps = [
    { title: 'Academic', icon: GraduationCap },
    { title: 'Skills', icon: Code2 },
    { title: 'GitHub Data', icon: Code2 },
    { title: 'Resume', icon: FileUp },
    { title: 'Mock Scores', icon: Trophy },
  ];

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      if (!resumeFile) {
        alert("Please upload a resume before predicting.");
        return;
      }
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('resume', resumeFile);

        const res = await fetch('http://localhost:5000/api/predict/run', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          },
          body: formData
        });
        
        if (!res.ok) {
           throw new Error("Failed to process prediction");
        }
        
        const data = await res.json();
        // optionally store the prediction data locally before navigating!
        localStorage.setItem('predictionResult', JSON.stringify(data));
        navigate('/processing');
      } catch (err) {
        console.error(err);
        alert(err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction < 0 ? 100 : -100, opacity: 0 })
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Academic Background</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">CGPA</label>
                <input type="number" step="0.1" placeholder="e.g. 8.5" className="w-full bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Semester</label>
                <input type="number" placeholder="e.g. 7" className="w-full bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Branch</label>
              <select className="w-full bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500 appearance-none">
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Electronics</option>
              </select>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Technical Skills</h3>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Primary Programming Languages (comma separated)</label>
              <input type="text" placeholder="Python, C++, Java" className="w-full bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Frameworks / Databases</label>
              <input type="text" placeholder="React, Node.js, MongoDB" className="w-full bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-500" />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">GitHub Connection</h3>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Linked GitHub Account</label>
              <div className="flex gap-2 items-center bg-[#1A1A24] border border-[var(--color-border-glass)] rounded-xl py-3 px-4 text-white">
                <span className="truncate opacity-80 flex-1">
                 {dbGithubUrl || "No GitHub profile linked"}
                </span>
                <span className="text-cyan-400 text-sm whitespace-nowrap px-2">✓ Verified</span>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-green-500/30 bg-green-500/10 text-green-400 text-sm mt-4">
              GitHub URL automatically synchronized from your profile.
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Upload Resume</h3>
            <label className="border-2 border-dashed border-[var(--color-border-glass)] rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all text-center">
              <input 
                type="file" 
                className="hidden" 
                accept=".pdf"
                onChange={(e) => setResumeFile(e.target.files[0])}
              />
              <FileUp className="w-10 h-10 text-gray-400 mb-4" />
              <p className="text-gray-300 font-medium mb-1">
                {resumeFile ? resumeFile.name : "Click to Upload or drag directly"}
              </p>
              <p className="text-gray-500 text-sm">PDF formats only (Max 5MB)</p>
            </label>
          </div>
        );
      case 4:
        const displayScore = dbMockScore !== null ? dbMockScore : 0;
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Mock Test Scores</h3>
            <div className="p-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm mb-6">
              Scores are automatically synchronized from your latest database test. Required inputs (2) are duplicated from your singular Mock Test score.
            </div>
            <div>
              <label className="flex justify-between text-sm text-gray-400 mb-2">
                <span>DSA Score (out of 100)</span>
                <span className="text-cyan-400">{displayScore}</span>
              </label>
              <input type="range" min="0" max="100" value={displayScore} readOnly className="w-full accent-cyan-500 h-2 bg-gray-800 rounded-lg appearance-none cursor-not-allowed opacity-80" />
            </div>
            <div className="mt-6">
              <label className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Aptitude Score (out of 100)</span>
                <span className="text-cyan-400">{displayScore}</span>
              </label>
              <input type="range" min="0" max="100" value={displayScore} readOnly className="w-full accent-cyan-500 h-2 bg-gray-800 rounded-lg appearance-none cursor-not-allowed opacity-80" />
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#05050A] pt-24 px-4 pb-12">
      <div className="max-w-3xl mx-auto">

        {/* Stepper Header */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-[var(--color-border-glass)] -translate-y-1/2 -z-10" />
          <motion.div
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400 -translate-y-1/2 -z-10 transition-all duration-500"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const isActive = currentStep === i;
            const isCompleted = currentStep > i;

            return (
              <div key={i} className="flex flex-col items-center relative">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-[var(--color-bg-dark)] border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)]' : isCompleted ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white' : 'bg-[#1A1A24] text-gray-500 border border-[var(--color-border-glass)]'}`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : isCompleted ? 'text-white' : 'text-gray-500'}`} />
                </div>
                {/* hide labels on mobile */}
                <span className={`hidden sm:block absolute top-[120%] text-xs font-medium whitespace-nowrap transition-colors ${isActive ? 'text-cyan-400' : 'text-gray-500'}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Content Panel */}
        <GlassCard className="min-h-[400px] flex flex-col justify-between">
          <div className="flex-1 overflow-hidden relative p-4">
            <AnimatePresence mode="wait" custom={1}>
              <motion.div
                key={currentStep}
                custom={1}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="border-t border-[var(--color-border-glass)] pt-6 mt-6 flex justify-between px-4">
            <Button
              variant="ghost"
              onClick={() => setCurrentStep(c => Math.max(0, c - 1))}
              className={currentStep === 0 ? 'invisible' : ''}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            <Button variant="primary" onClick={handleNext} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {currentStep === steps.length - 1 ? 'Generate Prediction' : 'Next Step'} 
              {!loading && <ArrowRight className="w-4 h-4 ml-1" />}
            </Button>
          </div>
        </GlassCard>

      </div>
    </div>
  );
}
