import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import { motion } from 'framer-motion';

export default function DashboardLayout() {
  return (
    <div className="flex bg-[#07070B] min-h-screen print:bg-white">
      <div className="print:hidden">
         <Sidebar />
      </div>
      <main className="flex-1 ml-64 p-8 overflow-y-auto print:ml-0 print:p-0 print:block print:overflow-visible text-white print:text-black">
        <div className="print:hidden">
           <DashboardHeader />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="max-w-6xl mx-auto print:max-w-none print:w-full print:m-0"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
