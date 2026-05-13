import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../../components/GlassCard';
import { Target, CheckCircle, Circle, ArrowRight, ExternalLink, Award, Code, Terminal, BookOpen, PlayCircle } from 'lucide-react';

const COURSE_DATABASE = [
  { id: 'c1', type: 'DSA', title: 'Data Structures & Algorithms Masterclass', platform: 'YouTube', url: 'https://youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz', thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop' },
  { id: 'c2', type: 'CoreCS', title: 'Computer Science Core Subjects for Interviews', platform: 'Coursera', url: 'https://www.coursera.org', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop' },
  { id: 'c3', type: 'Resume', title: 'How to Write a Tech Resume for FAANG', platform: 'YouTube', url: 'https://youtu.be/BYUy1yvjHxE', thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop' },
  { id: 'c4', type: 'GitHub', title: 'Git & GitHub Crash Course for Beginners', platform: 'YouTube', url: 'https://youtu.be/RGOj5yH7evk', thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=600&auto=format&fit=crop' },
  { id: 'c5', type: 'SystemDesign', title: 'System Design Interview Crash Course', platform: 'YouTube', url: 'https://youtu.be/bUHFg8Cj-Ro', thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop' },
  { id: 'c6', type: 'FullStack', title: 'Complete Web Development Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/', thumbnail: 'https://images.unsplash.com/photo-1627398240309-089a14405527?q=80&w=600&auto=format&fit=crop' },
  { id: 'c7', type: 'Aptitude', title: 'Placement Aptitude Preparation & English', platform: 'YouTube', url: 'https://youtu.be/2XGCEALtvwY', thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop' },
  // Skill specific
  { id: 'sk1', type: 'react', title: 'Advanced React Patterns & State Management', platform: 'YouTube', url: 'https://youtube.com/playlist?list=PL4cUxeGkcC9gZD-Tvwfod2gaISzfRiP9d', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk2', type: 'python', title: 'Python for Data Structures and Machine Learning', platform: 'Udemy', url: 'https://www.udemy.com/course/python-for-data-structures-algorithms-and-interviews/', thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk3', type: 'java', title: 'Java Programming Masterclass', platform: 'Coursera', url: 'https://www.coursera.org/specializations/java-programming', thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk4', type: 'sql', title: 'Mastering SQL for Database Design', platform: 'YouTube', url: 'https://youtu.be/HXV3zeQKqGY', thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk5', type: 'node', title: 'Node.js, Express, MongoDB Bootcamp', platform: 'Udemy', url: 'https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/', thumbnail: 'https://images.unsplash.com/photo-1618401479427-c8ef9465fbe1?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk6', type: 'javascript', title: 'JavaScript Under The Hood', platform: 'YouTube', url: 'https://youtu.be/W6NZfCO5SIk', thumbnail: 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk7', type: 'machine learning', title: 'Machine Learning A-Z', platform: 'Coursera', url: 'https://www.coursera.org/learn/machine-learning', thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&auto=format&fit=crop' },
  { id: 'sk8', type: 'c++', title: 'C++ Programming for Competitive Coding', platform: 'YouTube', url: 'https://youtu.be/8jLOx1hD3_o', thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=600&auto=format&fit=crop' }
];

const initialTasks = [
  { id: 1, text: "Complete 50 Medium LeetCode DP Array Questions", link: "https://leetcode.com/problemset/all/?difficulty=MEDIUM", done: false, impact: "High" },
  { id: 2, text: "Build a Microservice project and push to GitHub", link: "https://github.com/new", done: false, impact: "High" },
  { id: 3, text: "Revise OS and DBMS Concepts", link: "https://www.geeksforgeeks.org/operating-systems/", done: true, impact: "Medium" },
];

export default function LearningRoadmap() {
  const [tasks, setTasks] = useState(initialTasks);
  const [recommendedCourses, setRecommendedCourses] = useState([]);

  useEffect(() => {
    const rawResult = localStorage.getItem('predictionResult');
    if (rawResult) {
      try {
        const data = JSON.parse(rawResult);
        const p = data.prediction || {};
        const s = data.input_scores || {};
        const compType = p.company_type ? (p.company_type.charAt(0).toUpperCase() + p.company_type.slice(1)) : 'Product';

        const skills = data.resume_details?.matched_skills || [];

        // Recommend courses based on extracted resume skills
        let recs = [];
        
        // 1. Try mapping the extracted skills directly
        skills.forEach(skill => {
            const skillLower = skill.toLowerCase();
            const matchedCourse = COURSE_DATABASE.find(c => skillLower.includes(c.type.toLowerCase()) || c.type.toLowerCase().includes(skillLower));
            if (matchedCourse) {
                recs.push(matchedCourse);
            }
        });

        // 2. If no skills matched the database, fallback to scores & company target
        if (recs.length === 0) {
          if ((s.mcq_score || 0) < 70) recs.push(COURSE_DATABASE.find(c => c.type === 'CoreCS'), COURSE_DATABASE.find(c => c.type === 'Aptitude'));
          if ((s.coding_score || 0) < 75) recs.push(COURSE_DATABASE.find(c => c.type === 'DSA'));
          if ((s.github_score || 0) < 75) recs.push(COURSE_DATABASE.find(c => c.type === 'GitHub'));
          if ((s.resume_score || 0) < 80) recs.push(COURSE_DATABASE.find(c => c.type === 'Resume'));
          if (compType.toLowerCase() === 'product' || compType.toLowerCase() === 'ai_ml') recs.push(COURSE_DATABASE.find(c => c.type === 'SystemDesign'));
          if (compType.toLowerCase() === 'startup') recs.push(COURSE_DATABASE.find(c => c.type === 'FullStack'));
        }

        recs = [...new Set(recs)].filter(Boolean);
        
        // 3. Final default fallback
        if (recs.length === 0) {
          recs = [COURSE_DATABASE.find(c => c.type === 'SystemDesign'), COURSE_DATABASE.find(c => c.type === 'FullStack')];
        }
        setRecommendedCourses(recs.slice(0, 4));
      } catch (err) {
        console.error("Error setting recommended courses", err);
      }
    }
  }, []);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const completedCount = tasks.filter(t => t.done).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="space-y-8 pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-heading text-white mb-2">Personalized Roadmap</h1>
        <p className="text-gray-400">Action items curated by AI to boost your placement probability.</p>
      </div>

      {/* Progress Monitor */}
      <GlassCard className="relative overflow-hidden mb-8">
        <div className="flex justify-between items-center mb-6 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border border-cyan-500/50 bg-cyan-500/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Readiness Progress</h3>
              <p className="text-sm text-gray-400">{completedCount} of {tasks.length} tasks completed</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-cyan-400 font-heading">
            {progressPercent}%
          </div>
        </div>

        <div className="w-full h-3 bg-[var(--color-border-glass)] rounded-full overflow-hidden relative z-10">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </div>
      </GlassCard>

      {/* Task List (Checklist UI) */}
      <div className="relative border-l border-[var(--color-border-glass)] ml-6 pl-8 space-y-8">
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`relative group ${task.done ? 'opacity-50' : ''}`}
          >
            {/* Timeline dot */}
            <div className="absolute -left-[41px] top-6 w-5 h-5 rounded-full bg-[#05050A] border-2 border-cyan-400 flex items-center justify-center -translate-y-1/2 group-hover:bg-cyan-400/20 transition-colors">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>

            <GlassCard className="!p-5 border-[var(--color-border-glass)] hover:border-cyan-500/50 flex gap-4 items-start select-none cursor-pointer" onClick={() => toggleTask(task.id)}>
              <button className="mt-1 shrink-0">
                {task.done ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </motion.div>
                ) : (
                  <Circle className="w-6 h-6 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                )}
              </button>
              <div className="flex-1">
                <h4 className={`text-lg font-medium transition-colors ${task.done ? 'text-gray-500 line-through' : 'text-gray-200'}`}>
                  {task.text}
                </h4>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`text-xs px-2 py-1 rounded border ${task.impact === 'High' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                    task.impact === 'Medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                      'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                    {task.impact} Impact
                  </span>
                  {!task.done && task.link ? (
                    <a href={task.link} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer z-10 relative" onClick={(e) => e.stopPropagation()}>
                      View Resources <ArrowRight className="w-3 h-3" />
                    </a>
                  ) : !task.done ? (
                    <span className="text-xs text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer">
                      View Resources <ArrowRight className="w-3 h-3" />
                    </span>
                  ) : null}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Recommended Courses Section */}
      {recommendedCourses.length > 0 && (
        <div className="pt-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500/20 to-rose-500/20 flex items-center justify-center border border-pink-500/30">
              <PlayCircle className="w-5 h-5 text-pink-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold font-heading text-white">Recommended Video Lessons</h2>
              <p className="text-gray-400 text-sm mt-0.5">Curated tutorials to fix your specific skill gaps</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {recommendedCourses.map((course) => (
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                key={course.id}
                className="group block"
              >
                <GlassCard hoverEffect={true} className="!p-4 border-gray-700 hover:border-pink-500/40 flex gap-4 items-center h-full">
                  <div className="w-24 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                      <PlayCircle className="w-8 h-8 text-white opacity-80" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-pink-400 mb-1 tracking-wide">{course.platform}</div>
                    <h3 className="text-white font-medium text-sm leading-tight group-hover:text-pink-300 transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="flex items-center mt-2 text-xs text-gray-500 font-medium whitespace-nowrap">
                      Watch Video <ExternalLink className="w-3 h-3 ml-1" />
                    </div>
                  </div>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Certification Platforms Section */}
      <div className="pt-12">
        <h2 className="text-2xl font-bold font-heading text-white mb-6 flex items-center gap-3">
          <Award className="w-7 h-7 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
          Practice & Certifications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="https://www.coursera.org/" target="_blank" rel="noopener noreferrer" className="block group">
            <GlassCard hoverEffect={true} className="!p-6 border-blue-500/30 hover:border-blue-400/60 transition-all h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">Coursera</h3>
              <p className="text-sm text-gray-400 mb-6 flex-1">Complete professional tech courses and earn certificates from world-class universities.</p>
              <div className="text-sm font-semibold text-blue-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore Courses <ExternalLink className="w-4 h-4 ml-1" />
              </div>
            </GlassCard>
          </a>

          <a href="https://www.hackerrank.com/interview/interview-preparation-kit" target="_blank" rel="noopener noreferrer" className="block group">
            <GlassCard hoverEffect={true} className="!p-6 border-green-500/30 hover:border-green-400/60 transition-all h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 text-green-400 border border-green-500/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-300 transition-colors">HackerRank</h3>
              <p className="text-sm text-gray-400 mb-6 flex-1">Take skill assessment tests to validate your coding proficiency with verified certificates.</p>
              <div className="text-sm font-semibold text-green-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Get Certified <ExternalLink className="w-4 h-4 ml-1" />
              </div>
            </GlassCard>
          </a>

          <a href="https://www.codechef.com/practice" target="_blank" rel="noopener noreferrer" className="block group">
            <GlassCard hoverEffect={true} className="!p-6 border-orange-500/30 hover:border-orange-400/60 transition-all h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4 text-orange-400 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                <Code className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">CodeChef</h3>
              <p className="text-sm text-gray-400 mb-6 flex-1">Participate in weekly contests, solve algorithmic challenges, and increase your global rating.</p>
              <div className="text-sm font-semibold text-orange-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Start Practice <ExternalLink className="w-4 h-4 ml-1" />
              </div>
            </GlassCard>
          </a>
        </div>
      </div>
    </div>
  );
}
