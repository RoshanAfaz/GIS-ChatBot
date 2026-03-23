import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, TrendingUp, ShieldAlert, Zap, Activity, Info, ChevronUp } from 'lucide-react';

const InsightPanel = ({ isDarkMode, insights, onCardClick }) => {
  return (
    <div className="absolute bottom-6 left-0 right-0 px-6 md:px-8 z-[500] pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col md:flex-row gap-4 overflow-x-auto no-scrollbar pb-2"
        >
          {insights.map((insight, idx) => (
            <motion.div
              key={insight.id}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => onCardClick(insight)}
              className={`flex-shrink-0 w-full md:w-80 backdrop-blur-2xl p-4 rounded-[28px] shadow-2xl border flex flex-col gap-3 group cursor-pointer transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700' 
                  : 'bg-white/90 border-white/50 hover:border-blue-100 shadow-slate-200/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  insight.type === 'critical' ? 'bg-red-500/10 text-red-500 group-hover:bg-red-500 group-hover:text-white' :
                  insight.type === 'warning' ? 'bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white' :
                  'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white'
                }`}>
                  <insight.icon size={20} />
                </div>
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-tight ${
                  insight.type === 'critical' ? 'bg-red-500/10 text-red-500' :
                  insight.type === 'warning' ? 'bg-orange-500/10 text-orange-500' :
                  'bg-blue-500/10 text-blue-500'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                    insight.type === 'critical' ? 'bg-red-500' :
                    insight.type === 'warning' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`} />
                  {insight.status}
                </div>
              </div>

              <div>
                <h4 className={`text-sm font-black mb-1 transition-colors ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                  {insight.title}
                </h4>
                <p className={`text-[11px] leading-relaxed font-medium transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {insight.description}
                </p>
              </div>

              <div className={`h-1.5 w-full rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${insight.intensity}%` }}
                  className={`h-full rounded-full ${
                    insight.type === 'critical' ? 'bg-red-500' :
                    insight.type === 'warning' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default InsightPanel;
