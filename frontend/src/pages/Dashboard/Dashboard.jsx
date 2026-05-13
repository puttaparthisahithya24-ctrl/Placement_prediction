import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { TrendingUp, Building2, CheckCircle2, Bot, Code2, FileText, ArrowRight, Target, PlayCircle, ExternalLink, BookOpen, Briefcase, MapPin, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import GlassCard from '../../components/GlassCard';
import AnimatedCounter from '../../components/AnimatedCounter';

const defaultPieData = [
  { name: 'No Skills Extracted', value: 100, isError: true }
];
const COLORS = ['#4F46E5', '#06B6D4', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#ec4899', '#f97316', '#14b8a6', '#6366f1'];

const radarData = [
  { subject: 'Problem Solving', A: 120, fullMark: 150 },
  { subject: 'System Design', A: 98, fullMark: 150 },
  { subject: 'Algorithms', A: 86, fullMark: 150 },
  { subject: 'Communication', A: 99, fullMark: 150 },
  { subject: 'Core CS', A: 85, fullMark: 150 },
  { subject: 'Coding Speed', A: 65, fullMark: 150 },
];

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState({
    status: 'Pending',
    salary: '$85k - $120k',
    cluster: 'Product',
    confidence: 89
  });

  const [metrics, setMetrics] = useState([
    { name: 'CGPA', score: 85 },
    { name: 'GitHub', score: 92 },
    { name: 'Resume', score: 78 },
    { name: 'Mock Test', score: 88 },
  ]);

  const [pieData, setPieData] = useState(defaultPieData);
  const [roadmap, setRoadmap] = useState([]);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  useEffect(() => {
    const rawResult = localStorage.getItem('predictionResult');
    if (rawResult) {
      try {
        const data = JSON.parse(rawResult);
        const p = data.prediction || {};
        const s = data.input_scores || {};
        
        let statusText = 'Pending';
        let confCounter = 89;

        if (p.placement_readiness === 2) {
            statusText = 'Fully Ready';
            confCounter = 92;
        } else if (p.placement_readiness === 1) {
            statusText = 'Improvement Needed';
            confCounter = 72;
        } else if (p.placement_readiness === 0) {
            statusText = 'Not Ready';
            confCounter = 48;
        }

        const compType = p.company_type ? (p.company_type.charAt(0).toUpperCase() + p.company_type.slice(1)) : 'Product';
        
        // Increase confidence score slightly for service type as requested
        if (compType.toLowerCase() === 'service') {
           confCounter += 12; // Boost confidence for service sector
        }
        
        // Cap confidence at 99
        confCounter = Math.min(confCounter, 99);

        setStats({
          status: statusText,
          salary: p.salary_lpa ? `₹${p.salary_lpa}L - ₹${(p.salary_lpa + 2.5).toFixed(1)}L` : '$85k - $120k',
          cluster: compType,
          confidence: confCounter
        });
        
        setMetrics([
          { name: 'CGPA', score: (user?.cgpa || 8.5) * 10 },
          { name: 'GitHub', score: s.github_score || 0 },
          { name: 'Resume', score: s.resume_score || 0 },
          { name: 'Mock Test', score: s.mcq_score || 0 },
        ]);

        if (data.resume_details?.matched_skills?.length > 0) {
          const loadedPieData = data.resume_details.matched_skills.map(skill => ({
            name: skill.charAt(0).toUpperCase() + skill.slice(1),
            value: 100 // Visual representation size
          }));
          setPieData(loadedPieData);
        } else {
          setPieData([{ name: 'No Skills Extracted', value: 100, isError: true }]);
        }
        
        if (data.roadmap && Array.isArray(data.roadmap)) {
           setRoadmap(data.roadmap);
        }

        const fetchJobs = async (role, skills, salary, companyType) => {
           setLoadingJobs(true);
           try {
              const res = await fetch('http://localhost:5000/api/jobs/recommendations', {
                 method: 'POST',
                 headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                 },
                 body: JSON.stringify({ role, skills, salary, companyType })
              });
              if(res.ok) {
                 const jobData = await res.json();
                 if(jobData.jobs) {
                    setRecommendedJobs(jobData.jobs);
                    // cache it so we don't re-fetch
                    const newData = { ...data, recommended_jobs: jobData.jobs };
                    localStorage.setItem('predictionResult', JSON.stringify(newData));
                 }
              }
           } catch(err) {
              console.error(err);
           }
           setLoadingJobs(false);
        };

        if (data.recommended_jobs) {
          setRecommendedJobs(data.recommended_jobs);
        } else if (data.prediction) {
          const roleStr = p.predicted_role || `${compType} Developer`;
          fetchJobs(roleStr, data.resume_details?.matched_skills || ['Software Development'], p.salary_lpa, compType);
        }
      } catch (err) {
        console.error("Failed to parse prediction result", err);
      }
    }
  }, [user]);

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const isPie = label === undefined;
      const displayName = isPie ? payload[0].name : label;
      const displayValue = isPie ? '' : ` : ${payload[0].value}`;
      return (
        <div className="bg-[#1A1A24] border border-cyan-500/30 p-3 rounded-lg shadow-xl">
          <p className="text-gray-300 font-medium">{`${displayName}${displayValue}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white mb-2">Welcome back, {user?.name?.split(' ')[0] || 'User'}.</h1>
          <p className="text-gray-400">Here is your AI-generated placement analysis.</p>
        </div>
        <div className={`hidden sm:flex items-center gap-2 border px-4 py-2 rounded-full ${stats.status === 'Placed' ? 'bg-gradient-to-r from-green-500/10 to-green-400/10 border-green-500/30 text-green-400' : 'bg-gradient-to-r from-yellow-500/10 to-orange-400/10 border-yellow-500/30 text-yellow-400'}`}>
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-medium text-sm">{stats.status === 'Placed' ? 'Profile Strong' : 'Needs Improvement'}</span>
        </div>
      </div>

      {/* Quick Actions / Action Cards Section */}
      <section className="mb-12">
        <h2 className="text-xl font-bold font-heading text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Link to="/build-profile">
              <GlassCard hoverEffect={true} className="h-full !p-6 group cursor-pointer border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center border border-cyan-500/30">
                    <Bot className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-cyan-400 transition-colors">
                    Analyze Placement
                  </h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Get an instant AI-powered placement prediction by updating your profile and resume.</p>
                <div className="flex items-center text-cyan-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Start Analysis <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            <Link to="/tests">
              <GlassCard hoverEffect={true} className="h-full !p-6 group cursor-pointer border-indigo-500/30 hover:shadow-[0_0_30px_rgba(79,70,229,0.2)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/30">
                    <Code2 className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-indigo-400 transition-colors">
                    Take Mock Test
                  </h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Evaluate your skills with an adaptive mock test tailored to your target role.</p>
                <div className="flex items-center text-indigo-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Begin Test <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}>
            <Link to="/roadmap">
              <GlassCard hoverEffect={true} className="h-full !p-6 group cursor-pointer border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center border border-purple-500/30">
                    <FileText className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-purple-400 transition-colors">
                    Interview Prep
                  </h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Practice AI-driven behavioral & technical questions to nail your next interview.</p>
                <div className="flex items-center text-purple-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Start Prep <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Top Cards (Stats) */}
      <h2 className="text-xl font-bold font-heading text-white mb-6">Overview Statistics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-2xl -z-10 group-hover:bg-green-500/20 transition-all" />
          <h3 className="text-gray-400 font-medium mb-1">Placement Status</h3>
          <div className={`text-3xl font-bold font-heading mt-2 ${stats.status === 'Placed' ? 'text-green-400' : 'text-yellow-400'}`}>{stats.status}</div>
        </GlassCard>
        
        <GlassCard className="flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl -z-10 group-hover:bg-cyan-500/20 transition-all" />
          <h3 className="text-gray-400 font-medium mb-1">Expected Salary</h3>
          <div className="text-white text-3xl font-bold font-heading mt-2 flex items-center gap-2">
            {stats.salary} <TrendingUp className="w-5 h-5 text-cyan-400" />
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -z-10 group-hover:bg-indigo-500/20 transition-all" />
          <h3 className="text-gray-400 font-medium mb-1">Company Cluster</h3>
          <div className="text-white text-3xl font-bold font-heading mt-2 flex items-center gap-2 truncate pr-2">
            {stats.cluster} <Building2 className="w-5 h-5 text-indigo-400 flex-shrink-0" />
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col relative overflow-hidden group border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
           <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rounded-2xl -z-10" />
           <h3 className="text-cyan-200 font-medium mb-1">Confidence Score</h3>
           <div className="text-cyan-400 text-4xl font-bold font-heading mt-auto self-end drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
             <AnimatedCounter value={stats.confidence.toString()} />%
           </div>
        </GlassCard>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Bar Chart */}
         <GlassCard className="col-span-1 lg:col-span-2 min-h-[400px]">
           <h3 className="text-xl font-bold text-white mb-6 font-heading">Performance Metrics</h3>
           <div className="w-full h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={metrics} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                 <XAxis dataKey="name" stroke="#6b7280" tick={{fill: '#9ca3af'}} />
                 <YAxis stroke="#6b7280" tick={{fill: '#9ca3af'}} />
                 <Tooltip content={customTooltip} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                 <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                   {metrics.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4F46E5' : '#06B6D4'} />
                   ))}
                 </Bar>
               </BarChart>
             </ResponsiveContainer>
           </div>
         </GlassCard>

         {/* Pie Chart */}
         <GlassCard className="min-h-[400px] flex flex-col">
           <h3 className="text-xl font-bold text-white mb-2 font-heading">Skill Distribution</h3>
           <div className="w-full h-[280px] flex-1">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={pieData}
                   cx="50%"
                   cy="50%"
                   innerRadius={60}
                   outerRadius={100}
                   paddingAngle={5}
                   dataKey="value"
                   stroke="none"
                 >
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.isError ? '#EF4444' : COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip content={customTooltip} />
               </PieChart>
             </ResponsiveContainer>
           </div>
           
           <div className="flex justify-center gap-4 flex-wrap mt-auto">
              {pieData.map((entry, index) => (
                <div key={index} className={`flex items-center gap-2 ${entry.isError ? 'opacity-80' : ''}`}>
                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: entry.isError ? '#EF4444' : COLORS[index % COLORS.length] }} />
                  <span className={`text-sm ${entry.isError ? 'text-red-400 font-medium' : 'text-gray-400'}`}>{entry.name}</span>
                </div>
              ))}
           </div>
         </GlassCard>
      </div>

      {/* AI Roadmap Section */}
      {roadmap.length > 0 && (
        <GlassCard className="w-full max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/30">
              <Target className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white font-heading">AI-Generated Roadmap</h3>
              <p className="text-gray-400 text-sm mt-1">Personalized actionable steps to achieve your target salary</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {roadmap.map((step, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex gap-4 items-start bg-[#1A1A24] p-4 rounded-xl border border-[var(--color-border-glass)] group hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold font-heading border border-indigo-500/20 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  {index + 1}
                </div>
                <p className="text-gray-300 leading-relaxed pt-1 group-hover:text-white transition-colors">{step}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      )}
      {/* Recommended Jobs Section */}
      <GlassCard className="w-full max-w-4xl mx-auto mt-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center border border-cyan-500/30">
            <Briefcase className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-heading">Recommended Opportunities</h3>
            <p className="text-gray-400 text-sm mt-1">AI-curated job openings matching your profile & skills</p>
          </div>
        </div>

        {loadingJobs ? (
          <div className="flex flex-col items-center justify-center py-12 text-cyan-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p className="animate-pulse">Curating your personalized opportunities from real-time data...</p>
          </div>
        ) : recommendedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedJobs.map((job, idx) => (
              <motion.div
                key={job.id || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <GlassCard className="h-full !p-5 flex flex-col hover:border-cyan-500/50 hover:bg-[#1A1A2A] transition-all group border-[var(--color-border-glass)] border">
                   <div className="flex justify-between items-start mb-3">
                      <div>
                         <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{job.jobTitle}</h4>
                         <p className="text-gray-400 text-sm flex items-center gap-2 mt-1">
                            <Building2 className="w-4 h-4" /> {job.company}
                         </p>
                      </div>
                      <div className="bg-green-500/10 border border-green-500/30 text-green-400 text-xs px-2 py-1 rounded shadow-sm whitespace-nowrap">
                         {job.matchPercentage}% Match
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="flex items-center gap-1"><TrendingUp className="w-4 h-4" /> {job.salaryEstimate}</span>
                   </div>

                   <div className="mt-auto pt-4 border-t border-[var(--color-border-glass)] flex justify-between items-center">
                      <span className="text-xs text-gray-400 font-medium bg-[#13131A] px-2 py-1 rounded">via {job.platform}</span>
                      <a 
                        href={`https://www.naukri.com/search?q=${encodeURIComponent(job.searchQuery || job.jobTitle)}`}
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1 text-sm font-medium text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                      >
                         Apply Now <ExternalLink className="w-4 h-4" />
                      </a>
                   </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center text-gray-500">
            No recommendations generated. Try refreshing your prediction.
          </div>
        )}
      </GlassCard>

    </div>
  );
}
