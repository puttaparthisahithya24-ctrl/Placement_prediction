import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col pt-20">
      <Navbar />
      <main className="flex-grow w-full">
        <Outlet />
      </main>
      
      {/* Simple Footer */}
      <footer className="border-t border-[var(--color-border-glass)] py-8 mt-12 bg-[var(--color-bg-dark)]">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>© 2026 Placement Predictor Project. Built with React & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
}
