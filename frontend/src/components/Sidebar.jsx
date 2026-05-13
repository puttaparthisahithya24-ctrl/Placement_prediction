import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Crosshair, FileText, Settings, LogOut, BrainCircuit, BookOpen } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Skill Analysis', path: '/tests', icon: BrainCircuit },
    { name: 'Roadmap', path: '/roadmap', icon: Crosshair },
    { name: 'Self Paced', path: '/self-paced', icon: BookOpen },
    { name: 'Report', path: '/report', icon: FileText },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 glass-panel !rounded-none !border-y-0 !border-l-0 flex flex-col pt-8 pb-4">
      <div className="px-6 mb-10 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
          <span className="text-white font-bold text-sm">P</span>
        </div>
        <span className="font-bold text-lg tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 to-cyan-200">
          Predictor<span className="text-cyan-400">AI</span>
        </span>
      </div>

      <div className="flex-1 flex flex-col gap-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                  ? 'bg-gradient-to-r from-[rgba(79,70,229,0.2)] to-[rgba(6,182,212,0.2)] text-white border-l-2 border-cyan-400 shadow-[inset_4px_0_0_0_rgba(6,182,212,1)]'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* <div className="px-4 mt-auto">
        <div className="h-[1px] w-full bg-[var(--color-border-glass)] mb-4" />
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors text-left">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors text-left">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div> */}
    </aside>
  );
}
