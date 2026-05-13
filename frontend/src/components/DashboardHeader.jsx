import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Settings, LogOut, ChevronDown, Sun, Moon } from 'lucide-react';
import EditProfileModal from './EditProfileModal';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';

export default function DashboardHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    // Close dropdown when clicking outside
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);

  return (
    <header className="flex justify-end items-center mb-8 relative z-50">
      <div className="relative" ref={dropdownRef}>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 bg-[var(--color-panel-glass)] border border-[var(--color-border-glass)] py-2 px-4 rounded-full transition-all outline-none focus:border-cyan-500/50"
          style={{ color: 'var(--color-text-main)' }}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center shadow-lg">
            <span className="font-bold text-sm text-white">{(user?.name || 'U')[0].toUpperCase()}</span>
          </div>
          <span className="font-medium hidden sm:block">{user?.name || 'User'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} style={{ color: 'var(--color-text-muted)' }} />
        </button>

        <AnimatePresence>
          {isOpen && (
              <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-3 w-64 glass-panel !bg-[var(--color-bg-menu)] backdrop-blur-xl shadow-2xl overflow-hidden origin-top-right border-[var(--color-border-glass)]"
            >
              <div className="px-5 py-4 border-b border-[var(--color-border-glass)] bg-gradient-to-br from-indigo-500/10 to-cyan-500/10">
                <p className="font-semibold" style={{ color: 'var(--color-text-main)' }}>{user?.name || 'User'}</p>
                <p className="text-xs mt-1 truncate" style={{ color: 'var(--color-text-muted)' }}>{user?.email || 'email@example.com'}</p>
              </div>
              
              <div className="py-2">
                <button 
                  onClick={() => setIsEditProfileOpen(true)}
                  className="w-full px-5 py-2.5 flex items-center gap-3 text-sm transition-colors text-left group"
                  style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-text-main)'; e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <User className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  Edit Profile
                </button>
                <button 
                  className="w-full px-5 py-2.5 flex items-center gap-3 text-sm transition-colors text-left group"
                 style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-text-main)'; e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <Settings className="w-4 h-4 text-indigo-400 group-hover:rotate-45 transition-transform" />
                  Settings
                </button>
                <button 
                  onClick={toggleTheme}
                  className="w-full px-5 py-2.5 flex items-center gap-3 text-sm transition-colors text-left group"
                  style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-text-main)'; e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-yellow-400 group-hover:scale-110 transition-transform" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                      Dark Mode
                    </>
                  )}
                </button>
              </div>

              <div className="py-2 border-t border-[var(--color-border-glass)]">
                <button 
                  onClick={handleLogout}
                  className="w-full px-5 py-2.5 flex items-center gap-3 text-sm text-red-500 hover:text-red-400 hover:bg-red-400/10 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <EditProfileModal 
        isOpen={isEditProfileOpen} 
        onClose={() => setIsEditProfileOpen(false)} 
      />
    </header>
  );
}
