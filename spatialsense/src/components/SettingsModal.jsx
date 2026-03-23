import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, ChevronRight, X, Server, Sparkles, Moon, Sun, Smartphone } from 'lucide-react';

const SettingsModal = ({ 
  showSettings, 
  setShowSettings, 
  isDarkMode, 
  setIsDarkMode, 
  animationsEnabled, 
  setAnimationsEnabled 
}) => {
  return (
    <AnimatePresence>
      {showSettings && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSettings(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`relative w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden p-8 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-50 rounded-2xl">
                  <Settings className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Settings</h3>
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Build Configuration</p>
                </div>
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <div className="space-y-6">
              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">API Configuration</label>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-bold">Groq Cloud Integration</span>
                  </div>
                  <div className="w-12 h-6 bg-green-500 rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full ml-auto shadow-sm" />
                  </div>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-100'}`}>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">Interface Preferences</label>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-bold">High-Fidelity Animations</span>
                    </div>
                    <div 
                      onClick={() => setAnimationsEnabled(!animationsEnabled)}
                      className={`w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors ${animationsEnabled ? "bg-blue-600" : "bg-slate-200"}`}
                    >
                      <motion.div 
                        animate={{ x: animationsEnabled ? 24 : 0 }}
                        className="w-4 h-4 bg-white rounded-full shadow-sm" 
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {isDarkMode ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-orange-400" />}
                      <span className="text-sm font-bold">Dark Mode (Experimental)</span>
                    </div>
                    <div 
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`w-12 h-6 rounded-full relative p-1 cursor-pointer transition-colors ${isDarkMode ? "bg-blue-600" : "bg-slate-200"}`}
                    >
                      <motion.div 
                        animate={{ x: isDarkMode ? 24 : 0 }}
                        className="w-4 h-4 bg-white rounded-full shadow-sm" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowSettings(false)}
              className="w-full mt-8 py-4 bg-brand-blue text-white rounded-2xl font-bold shadow-lg shadow-brand-blue/30 hover:bg-blue-600 transition-all active:scale-95"
            >
              Apply Changes
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SettingsModal;
