import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronRight, ChevronLeft, CheckCircle2, Clock } from 'lucide-react';
import GlassCard from '../../components/GlassCard';
import api from '../../api/axios';

export default function TestExecution() {
  const { domain } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [score, setScore] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        // Call backend generate test
        const response = await api.post('/tests/generate', { domain });
        if (response.data && response.data.questions) {
          setQuestions(response.data.questions);
        } else {
          setError('Invalid question format received from AI.');
        }
      } catch (err) {
        console.error("Test fetch error", err);
        setError('Failed to generate test. The AI might be overloaded or your API key is invalid.');
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [domain]);

  useEffect(() => {
    if (loading || error || score !== null) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, error, score]);

  useEffect(() => {
    const triggerSubmit = async () => {
      if (timeLeft === 0 && score === null && questions.length > 0) {
        setIsSubmitting(true);
        let calculatedCorrect = 0;
        questions.forEach((q, idx) => {
          if (answers[idx] === q.correctOptionIndex) {
            calculatedCorrect += 1;
          }
        });
        
        try {
          await api.post('/tests/submit', { domain, totalCorrect: calculatedCorrect });
        } catch (e) { console.error("Failed to save auto-submit score", e); }

        setScore(calculatedCorrect * 5);
        setIsSubmitting(false);
      }
    };
    triggerSubmit();
  }, [timeLeft, score, questions, answers, domain]);

  const handleSelectOption = (optionIndex) => {
    setAnswers({ ...answers, [currentIndex]: optionIndex });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    let calculatedCorrect = 0;
    
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctOptionIndex) {
        calculatedCorrect += 1;
      }
    });

    try {
      await api.post('/tests/submit', { domain, totalCorrect: calculatedCorrect });
    } catch (e) {
      console.error("Failed to save submission score", e);
    }

    setScore(calculatedCorrect * 5);
    setIsSubmitting(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="relative mb-6">
          <div className="w-24 h-24 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
          <Brain className="w-10 h-10 text-indigo-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
        </div>
        <h2 className="text-2xl font-bold font-heading text-white mb-2">Generating Test Matrix</h2>
        <p className="text-gray-400 max-w-md text-center">
          Our AI is dynamically crafting a unique {domain?.toUpperCase() || ''} assessment explicitly for your skill level. This takes a few seconds...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
        <p className="text-gray-300">{error}</p>
        <button onClick={() => navigate('/tests')} className="mt-6 px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20">
          Go Back
        </button>
      </div>
    );
  }

  if (score !== null) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-6">
        <GlassCard className="p-10 text-center max-w-2xl border-cyan-500/30">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-400" />
          </div>
          <h2 className="text-4xl font-bold font-heading text-white mb-2">Test Completed!</h2>
          <p className="text-gray-400 mb-8">You finished the {domain?.toUpperCase() || ''} mock test.</p>
          
          <div className="bg-white/5 rounded-2xl p-8 mb-8 border border-white/10">
            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 mb-2">
              {score} / 100
            </div>
            <p className="text-gray-400 font-medium">Final Test Score</p>
            <div className="w-full bg-white/10 rounded-full h-3 mt-6 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-1000" 
                style={{ width: `${score}%` }}
              ></div>
            </div>
          </div>
          
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold rounded-full hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all transform hover:-translate-y-1"
          >
            Return to Dashboard
          </button>
        </GlassCard>
      </div>
    );
  }

  if (!questions || questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];
  const isSelected = (idx) => answers[currentIndex] === idx;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-4xl mx-auto pb-6">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white">{domain?.toUpperCase() || ''} Mock Test</h1>
          <p className="text-cyan-400 font-medium mt-1">Question {currentIndex + 1} of {questions.length}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-indigo-300">
            <Clock className="w-4 h-4" />
            <span className="font-semibold text-sm font-mono tracking-wider">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-white/5 rounded-full h-2 mb-6 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GlassCard className="!p-6 md:!p-8 mb-6 border-white/10 shadow-2xl relative overflow-hidden hidden-scrollbar">
            {currentQuestion.difficulty && (
              <div className={`absolute top-0 right-0 px-4 py-1 text-xs font-bold uppercase rounded-bl-xl
                ${currentQuestion.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' : 
                  currentQuestion.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 
                  'bg-red-500/20 text-red-400'}`}
              >
                {currentQuestion.difficulty}
              </div>
            )}
            
            <h2 className="text-lg md:text-xl font-semibold leading-relaxed text-white mb-5 pr-12">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 flex items-center gap-4 group
                    ${isSelected(idx) 
                      ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                      : 'bg-[#16161f] border-white/5 hover:border-white/20 hover:bg-white/5'
                    }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors
                    ${isSelected(idx) ? 'border-cyan-400' : 'border-gray-500 group-hover:border-gray-400'}
                  `}>
                    {isSelected(idx) && <div className="w-3 h-3 bg-cyan-400 rounded-full" />}
                  </div>
                  <span className={`text-base md:text-lg ${isSelected(idx) ? 'text-white' : 'text-gray-300 group-hover:text-gray-200'}`}>
                    {option}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button 
          onClick={handleBack}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="flex gap-4 ml-auto">
          {currentIndex < questions.length - 1 ? (
            <>
              <button 
                onClick={handleSkip}
                className="px-6 py-3 rounded-xl text-gray-400 hover:text-white font-medium hover:bg-white/5 transition-all"
              >
                Skip Option
              </button>
              
              <button 
                onClick={handleNext}
                className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all shadow-lg group
                  ${answers[currentIndex] !== undefined 
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                  }
                `}
              >
                Next <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </>
          ) : (
             <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] disabled:opacity-50"
              >
                {isSubmitting ? 'Scoring...' : 'Submit Final Test'} <CheckCircle2 className="w-5 h-5" />
             </button>
          )}
        </div>
      </div>
    </div>
  );
}
