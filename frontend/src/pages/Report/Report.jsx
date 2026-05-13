import { motion } from 'framer-motion';
import GlassCard from '../../components/GlassCard';
import Button from '../../components/Button';
import { Download, Share2, Printer, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LabelList } from 'recharts';

import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
export default function Report() {
  const { user } = useContext(AuthContext);

  const COLORS = ['#4F46E5', '#06B6D4', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#ec4899', '#f97316', '#14b8a6', '#6366f1'];

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const isPie = label === undefined;
      const displayName = isPie ? payload[0].name : label;
      const displayValue = isPie ? '' : ` : ${payload[0].value}`;
      return (
        <div className="bg-white border border-gray-200 p-3 rounded-lg shadow-xl text-gray-900">
          <p className="font-medium">{`${displayName}${displayValue}`}</p>
        </div>
      );
    }
    return null;
  };

  const [reportData, setReportData] = useState({
    status: 'Pending',
    salary: 'N/A',
    confidence: 0,
    skills: [],
    roadmap: [],
    mcqScore: 0,
    codingScore: 0,
    metrics: [],
    pieData: [],
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  });

  useEffect(() => {
    const rawResult = localStorage.getItem('predictionResult');
    if (rawResult) {
      try {
        const data = JSON.parse(rawResult);
        const p = data.prediction || {};
        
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

        const s = data.input_scores || {};
        const compType = p.company_type ? (p.company_type.charAt(0).toUpperCase() + p.company_type.slice(1)) : 'Product';
        if (compType.toLowerCase() === 'service') confCounter += 12;
        confCounter = Math.min(confCounter, 99);

        const loadedMetrics = [
          { name: 'CGPA', score: (user?.cgpa || 8.5) * 10 },
          { name: 'GitHub', score: s.github_score || 0 },
          { name: 'Resume', score: s.resume_score || 0 },
          { name: 'Mock Test', score: s.mcq_score || 0 },
        ];

        let loadedPieData = [];
        if (data.resume_details?.matched_skills?.length > 0) {
          loadedPieData = data.resume_details.matched_skills.map(skill => ({
            name: skill.charAt(0).toUpperCase() + skill.slice(1),
            value: 100
          }));
        }

        setReportData({
          status: statusText,
          salary: p.salary_lpa ? `₹${p.salary_lpa}L - ₹${(p.salary_lpa + 2.5).toFixed(1)}L` : '$85k - $120k',
          confidence: confCounter,
          skills: data.resume_details?.matched_skills || [],
          roadmap: data.roadmap || [],
          mcqScore: data.input_scores?.mcq_score || 0,
          codingScore: data.input_scores?.coding_score || 0,
          metrics: loadedMetrics,
          pieData: loadedPieData,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        });
      } catch (err) {
        console.error("Failed to load report data", err);
      }
    }
  }, []);
  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-8 print:hidden">
        <div>
          <h1 className="text-3xl font-bold font-heading text-white mb-2">Final Report</h1>
          <p className="text-gray-400">Your complete profile analysis ready for export.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="px-4 py-2 text-sm h-10" onClick={() => {
            const subject = encodeURIComponent("My AI Placement Report");
            const body = encodeURIComponent(`Hey! I just scored ${reportData.confidence}% on Predictor AI.\nCheck it out.`);
            window.open(`mailto:?subject=${subject}&body=${body}`);
          }}>
             <Share2 className="w-4 h-4" /> Share
          </Button>
          <Button variant="primary" onClick={() => window.print()} className="px-4 py-2 text-sm h-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
             <Printer className="w-4 h-4 text-white" /> Print / Save as PDF
          </Button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Document Preview styling */}
        <div className="bg-white rounded-xl overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.05)] text-gray-900 border border-[var(--color-border-glass)]">
          
          {/* Mock Header */}
          <div className="bg-gray-50 border-b border-gray-200 p-8 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-800">
                Predictor AI
              </span>
            </div>
            <div className="text-right">
               <h2 className="text-lg font-bold text-gray-800">Placement Analysis Report</h2>
               <p className="text-gray-500 text-sm">Generated: {reportData.date}</p>
            </div>
          </div>

          <div className="p-10 space-y-10">
             {/* Section 1 */}
             <div className="grid grid-cols-2 gap-8 pb-8 border-b border-gray-200">
               <div>
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Student Profile</h3>
                  <p className="font-medium text-lg text-gray-900">{user?.name || "Student Name"}</p>
                  <p className="text-gray-600">{user?.collegeName || "Engineering Institute"}</p>
                  <p className="text-gray-600">CGPA: {user?.cgpa || "N/A"}</p>
                  <p className="text-gray-600 truncate max-w-[250px]">{user?.email || "Student Email"}</p>
               </div>
               <div className="text-right">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Prediction Summary</h3>
                  <div className={`inline-block px-3 py-1 rounded-full font-bold text-sm mb-2 ${reportData.status === 'Fully Ready' ? 'bg-green-100 text-green-800' : reportData.status === 'Improvement Needed' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {reportData.status.toUpperCase()}
                  </div>
                  <p className="text-gray-800 font-medium">Confidence: {reportData.confidence}%</p>
                  <p className="text-gray-800">Expected Salary: {reportData.salary}</p>
               </div>
             </div>

             {/* Section 2 */}
             <div>
               <h3 className="text-lg font-bold text-gray-900 mb-4 border-l-4 border-indigo-600 pl-3">Data Distribution Plots</h3>
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-8 border-b border-gray-200">
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                     <h4 className="font-bold text-gray-700 mb-6 text-center">Performance Metrics</h4>
                     <div className="h-[250px] w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={reportData.metrics} margin={{ top: 25, right: 10, left: -20, bottom: 5 }}>
                           <XAxis dataKey="name" stroke="#6b7280" tick={{fill: '#6b7280', fontSize: 12}} />
                           <YAxis stroke="#6b7280" tick={{fill: '#6b7280', fontSize: 12}} />
                           <Tooltip content={customTooltip} cursor={{fill: 'rgba(0,0,0,0.05)'}} />
                           <Bar dataKey="score" radius={[8, 8, 0, 0]}>
                             <LabelList dataKey="score" position="top" fill="#4F46E5" fontSize={13} fontWeight="bold" />
                             {reportData.metrics.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#4F46E5' : '#06B6D4'} />
                             ))}
                           </Bar>
                         </BarChart>
                       </ResponsiveContainer>
                     </div>
                     <div className="flex flex-wrap justify-center gap-4 mt-6">
                        {reportData.metrics.map((m, index) => (
                          <div key={index} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
                             <span className="text-sm font-medium text-gray-500">{m.name}:</span>
                             <span className="text-sm font-bold text-indigo-600">{m.score}</span>
                          </div>
                        ))}
                     </div>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col">
                     <h4 className="font-bold text-gray-700 mb-2 text-center">Skill Distribution</h4>
                     <div className="flex-1 w-full relative min-h-[220px]">
                        {reportData.pieData.length > 0 ? (
                           <ResponsiveContainer width="100%" height="100%">
                             <PieChart>
                               <Pie
                                 data={reportData.pieData}
                                 cx="50%"
                                 cy="50%"
                                 innerRadius={50}
                                 outerRadius={80}
                                 paddingAngle={5}
                                 dataKey="value"
                                 stroke="none"
                               >
                                 {reportData.pieData.map((entry, index) => (
                                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                 ))}
                               </Pie>
                               <Tooltip content={customTooltip} />
                             </PieChart>
                           </ResponsiveContainer>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400 italic">No skills extracted</div>
                        )}
                     </div>
                     <div className="flex flex-wrap justify-center gap-3 mt-4">
                        {reportData.pieData.map((entry, index) => (
                          <div key={index} className="flex items-center gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                            <span className="text-xs text-gray-600 font-medium">{entry.name}</span>
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
             </div>
             
             <div>
               <h3 className="text-lg font-bold text-gray-900 mb-4 border-l-4 border-indigo-600 pl-3">AI-Generated Roadmap</h3>
               <div className="grid gap-6 pb-2">
                 <div>
                   <h4 className="font-bold text-gray-700 mb-2">Recommended Steps</h4>
                   {reportData.roadmap.length > 0 ? (
                     <ul className="list-decimal pl-5 text-gray-600 space-y-2">
                       {reportData.roadmap.map((step, index) => (
                         <li key={index}>{step}</li>
                       ))}
                     </ul>
                   ) : (
                     <p className="text-gray-500 italic text-sm">Roadmap unavailable. Run an initial placement analysis.</p>
                   )}
                 </div>
               </div>
             </div>

             {/* Section 3 Watermark/disclaimer */}
             <div className="pt-8 text-center text-sm text-gray-400 mt-20 relative">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] font-bold text-gray-100/50 -rotate-12 pointer-events-none select-none">
                 PREVIEW
               </div>
               <p className="relative z-10">*This report is generated using aggregated mock data and ML predictions.</p>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
