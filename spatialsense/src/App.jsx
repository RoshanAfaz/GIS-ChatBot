import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SettingsModal from "./components/SettingsModal";
import MapDashboard from "./pages/MapDashboard";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import ErrorBoundary from "./components/ErrorBoundary";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const AnimatedRoutes = ({ isDarkMode, animationsEnabled }) => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <motion.div
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.5 }}
              className="h-full w-full"
            >
              <MapDashboard isDarkMode={isDarkMode} animationsEnabled={animationsEnabled} />
            </motion.div>
          } 
        />
        <Route 
          path="/analytics" 
          element={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="h-full w-full"
            >
              <Analytics isDarkMode={isDarkMode} />
            </motion.div>
          } 
        />
        <Route 
          path="/reports" 
          element={
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="h-full w-full"
            >
              <Reports isDarkMode={isDarkMode} />
            </motion.div>
          } 
        />
        <Route path="*" element={<div className="hidden">Loading...</div>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showLayers, setShowLayers] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString());
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className={`h-screen w-screen flex flex-col font-sans select-none overflow-hidden transition-colors duration-500 ${isDarkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
        
        {/* Dynamic Abstract Background for Premium Feel */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              x: [0, 100, 0],
              y: [0, -50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className={`absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[120px] ${isDarkMode ? 'bg-blue-600/30' : 'bg-blue-200'}`}
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [0, -120, 0],
              x: [0, -80, 0],
              y: [0, 100, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] ${isDarkMode ? 'bg-purple-600/30' : 'bg-purple-200'}`}
          />
        </div>

        <ErrorBoundary>
          <Navbar 
            isDarkMode={isDarkMode}
            lastUpdated={lastUpdated}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
            setShowSettings={setShowSettings}
            showLayers={showLayers}
            setShowLayers={setShowLayers}
            showProfile={showProfile}
            setShowProfile={setShowProfile}
          />
        </ErrorBoundary>

        <div className="flex-1 overflow-hidden relative">
          <ErrorBoundary>
            <AnimatedRoutes isDarkMode={isDarkMode} animationsEnabled={animationsEnabled} />
          </ErrorBoundary>
        </div>

        <SettingsModal 
          showSettings={showSettings}
          setShowSettings={setShowSettings}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          animationsEnabled={animationsEnabled}
          setAnimationsEnabled={setAnimationsEnabled}
        />

      </div>
    </Router>
  );
}

export default App;