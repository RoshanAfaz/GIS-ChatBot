import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Activity, Heart, Zap, Crosshair, Map as MapIcon, ChevronRight } from 'lucide-react';

const LayerControlPanel = ({ 
  isDarkMode, 
  layers, 
  toggleLayer 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`absolute top-24 right-4 z-[500] w-64 backdrop-blur-xl border shadow-2xl rounded-3xl overflow-hidden transition-all duration-500 ${isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-white'}`}
    >
      <div className={`p-4 border-b flex items-center justify-between ${isDarkMode ? 'border-slate-800 bg-slate-800/50' : 'border-slate-100 bg-slate-50/50'}`}>
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-blue-500" />
          <span className={`text-xs font-black uppercase tracking-widest ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Map Layers</span>
        </div>
      </div>
      
      <motion.div 
        className="p-2 space-y-1"
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
      >
        {Object.entries(layers).map(([id, layer]) => (
          <motion.button
            key={id}
            variants={{
              hidden: { opacity: 0, x: -10 },
              show: { opacity: 1, x: 0 }
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleLayer(id)}
            className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all group ${
              layer.active 
                ? (isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600') 
                : (isDarkMode ? 'text-slate-500 hover:bg-slate-800' : 'text-slate-400 hover:bg-slate-50')
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl transition-colors ${
                layer.active 
                  ? (isDarkMode ? 'bg-blue-500/20' : 'bg-white shadow-sm') 
                  : (isDarkMode ? 'bg-slate-800' : 'bg-slate-100')
              }`}>
                {id === 'hotspots' && <Activity className="w-4 h-4" />}
                {id === 'hospitals' && <Heart className="w-4 h-4" />}
                {id === 'traffic' && <Zap className="w-4 h-4" />}
              </div>
              <span className="text-xs font-bold">{layer.name}</span>
            </div>
            <div className={`w-1.5 h-1.5 rounded-full transition-all ${layer.active ? 'bg-blue-500 scale-125' : 'bg-slate-300 scale-100'}`} />
          </motion.button>
        ))}
      </motion.div>

      <div className={`mt-2 p-5 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-100'}`}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Risk Telemetry</span>
        </div>
        <div className="space-y-4">
          <div className="relative">
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-blue-500 via-yellow-400 to-red-600" />
            <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2 px-0.5">
              <span>Stable</span>
              <span>Moderate</span>
              <span>Critical</span>
            </div>
          </div>
          
          <div className="pt-2 border-t border-slate-100/10 space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[9px] font-bold text-slate-400 uppercase">Blue: Seasonal Drift / Low Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-[9px] font-bold text-slate-400 uppercase">Yellow: High Traffic / Active Alerts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[9px] font-bold text-slate-400 uppercase">Red: Emergency / High Severity</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LayerControlPanel;
