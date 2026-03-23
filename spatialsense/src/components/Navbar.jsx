import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FileText, Menu, ChevronDown, User, LogOut, Cpu, Zap, MapPin, Layers as LayersIcon, Map as MapIcon, BarChart3, Settings 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ 
  isDarkMode, 
  lastUpdated, 
  setIsSidebarOpen, 
  isSidebarOpen,
  setShowSettings,
  setShowLayers,
  showLayers,
  showProfile,
  setShowProfile
}) => {
  return (
    <nav className={`h-16 border-b flex items-center justify-between px-4 md:px-6 z-[1000] shadow-sm transition-colors duration-500 ${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-100"}`}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-lg md:hidden"
        >
          <Menu className={`w-6 h-6 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`} />
        </button>
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center shadow-lg shadow-brand-blue/30">
            <LayersIcon className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col -gap-1">
            <span className={`text-lg md:text-xl font-bold tracking-tight leading-tight transition-colors ${isDarkMode ? "text-white" : "text-brand-dark"}`}>
              SpatialSense<span className="text-brand-blue">.ai</span>
            </span>
            <div className="flex items-center gap-1.5 px-0.5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <Cpu className="w-2.5 h-2.5" />
                <span>v2.5 (Local Build)</span>
              </div>
            </div>
          </div>
        </NavLink>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          {[
            { name: "Map", path: "/", icon: MapIcon },
            { name: "Analytics", path: "/analytics", icon: BarChart3 },
            { name: "Reports", path: "/reports", icon: FileText },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all
                ${isActive 
                  ? 'bg-white dark:bg-slate-700 text-brand-blue shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}
              `}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2" />

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowLayers(!showLayers)}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${showLayers ? 'text-brand-blue' : 'text-slate-500 hover:text-brand-blue'}`}
          >
            <LayersIcon className="w-4 h-4" />
            Layers
          </button>
          <button 
            onClick={() => setShowSettings(true)}
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-blue transition-colors"
          >
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2" />

        <div className="relative">
          <div 
            onClick={() => setShowProfile(!showProfile)}
            className={`flex items-center gap-3 px-3 py-1.5 rounded-full border group cursor-pointer transition-colors ${isDarkMode ? 'bg-slate-800 border-slate-700 hover:border-slate-600' : 'bg-slate-50 border-slate-100 hover:border-blue-200'}`}
          >
            <div className="w-6 h-6 rounded-full bg-brand-blue flex items-center justify-center text-[10px] font-bold text-white uppercase">
              jd
            </div>
            <span className={`text-xs font-semibold ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>John Doe</span>
            <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${showProfile ? 'rotate-180' : ''}`} />
          </div>
          
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className={`absolute top-full right-0 mt-2 w-56 backdrop-blur-xl border shadow-2xl rounded-2xl p-2 z-[2000] ${isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white border-slate-100'}`}
              >
                <div className="px-4 py-3 mb-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold dark:text-white">John Doe</p>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" />
                    GIS Specialist • Admin
                  </p>
                </div>
                <button className={`w-full px-4 py-2 text-left text-xs font-bold rounded-xl transition-colors flex items-center gap-3 ${isDarkMode ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400' : 'text-slate-600 hover:bg-slate-50 hover:text-brand-blue'}`}>
                  <User className="w-4 h-4" />
                  Profile Settings
                </button>
                <button className={`w-full px-4 py-2 text-left text-xs font-bold rounded-xl transition-colors flex items-center gap-3 ${isDarkMode ? 'text-slate-300 hover:bg-slate-800 hover:text-blue-400' : 'text-slate-600 hover:bg-slate-50 hover:text-brand-blue'}`}>
                  <Zap className="w-4 h-4" />
                  Live Performance
                </button>
                <div className="h-[1px] bg-slate-100 dark:bg-slate-800 my-1.5" />
                <button className="w-full px-4 py-2 text-left text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors flex items-center gap-3">
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
