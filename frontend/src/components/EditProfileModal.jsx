import { useState, useContext } from 'react';
import { X, Upload, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

export default function EditProfileModal({ isOpen, onClose }) {
  const { user, login } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    collegeName: user?.collegeName || '',
    semester: user?.semester || '',
    cgpa: user?.cgpa || '',
    address: user?.address || '',
    githubProfile: user?.githubProfile || '',
  });

  const [resumeFile, setResumeFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('collegeName', formData.collegeName);
      data.append('semester', formData.semester);
      data.append('cgpa', formData.cgpa);
      data.append('address', formData.address);
      data.append('githubProfile', formData.githubProfile);
      
      if (resumeFile) {
        data.append('resume', resumeFile);
      }

      const res = await api.put('/auth/profile', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Update Auth context with new user data
      if (res.data && res.data.token) {
        login(res.data.token, res.data);
      }
      
      onClose();
    } catch (error) {
      console.error("Failed to update profile", error);
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0f0f16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-white/5">
              <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-400">Edit Profile</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form id="editProfileForm" onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Email <span className="text-xs text-gray-500">(Cannot be changed)</span></label>
                  <input 
                    type="email" 
                    value={user?.email || ''} 
                    disabled 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-gray-500 cursor-not-allowed outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">College Name</label>
                    <input 
                      type="text" 
                      name="collegeName"
                      value={formData.collegeName}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
                      placeholder="Your College"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Semester</label>
                    <input 
                      type="text" 
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
                      placeholder="e.g. 6th"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">CGPA</label>
                    <input 
                      type="number" 
                      step="0.01"
                      name="cgpa"
                      value={formData.cgpa}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all"
                      placeholder="e.g. 8.5"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    GitHub Profile Link {user?.githubProfile && <span className="text-xs text-gray-500">(Fetched from Database)</span>}
                  </label>
                  <input 
                    type="url" 
                    name="githubProfile"
                    value={formData.githubProfile}
                    onChange={handleChange}
                    disabled={!!user?.githubProfile}
                    className={`w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all ${user?.githubProfile ? 'text-gray-500 cursor-not-allowed' : ''}`}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows="2"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 outline-none transition-all resize-none"
                    placeholder="Your Address"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Resume Upload (PDF/DOCX)</label>
                  <div className="relative w-full">
                    <input 
                      type="file" 
                      id="resumeUpload"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="resumeUpload" className="flex flex-col justify-center items-center w-full bg-white/5 border border-dashed border-white/20 rounded-lg px-4 py-6 cursor-pointer hover:border-cyan-500/50 hover:bg-white/10 transition-all text-center">
                      {resumeFile ? (
                        <div className="flex items-center justify-center gap-2 text-cyan-400">
                          <CheckCircle2 className="w-6 h-6" />
                          <span className="text-sm font-medium truncate max-w-[200px]">{resumeFile.name}</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-2 text-gray-400">
                          <Upload className="w-8 h-8 mb-2" />
                          <span className="text-sm">Click to upload or drag & drop</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

              </form>
            </div>

            <div className="px-6 py-4 border-t border-white/5 bg-white/5 flex justify-end gap-3 rounded-b-2xl">
              <button 
                onClick={onClose}
                className="px-5 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
              <button 
                form="editProfileForm"
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-lg text-sm font-medium text-white shadow-lg bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
