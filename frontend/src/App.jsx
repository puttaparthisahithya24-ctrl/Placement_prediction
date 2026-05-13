import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ProfileBuilder from './pages/ProfileBuilder/ProfileBuilder';
import ProcessingScreen from './pages/ProcessingScreen/ProcessingScreen';
import Dashboard from './pages/Dashboard/Dashboard';
// import SkillAnalysis from './pages/SkillAnalysis/SkillAnalysis';
import LearningRoadmap from './pages/LearningRoadmap/LearningRoadmap';
import Report from './pages/Report/Report';
import SelfPaced from './pages/SelfPaced/SelfPaced';
import TestSelection from './pages/TestSelection/TestSelection';
import TestExecution from './pages/TestExecution/TestExecution';

import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Routes with Main Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        {/* Setup Flow without Navbars */}
        <Route path="/build-profile" element={<ProfileBuilder />} />
        <Route path="/processing" element={<ProcessingScreen />} />

        {/* Dashboard Routes with Sidebar */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* <Route path="/skills" element={<SkillAnalysis />} /> */}
          <Route path="/roadmap" element={<LearningRoadmap />} />
          <Route path="/self-paced" element={<SelfPaced />} />
          <Route path="/report" element={<Report />} />
          <Route path="/tests" element={<TestSelection />} />
          <Route path="/test-execution/:domain" element={<TestExecution />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
