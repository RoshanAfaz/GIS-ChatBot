import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

const data = [
  { name: 'Chennai', incidents: 400, resolved: 240 },
  { name: 'Coimbatore', incidents: 300, resolved: 139 },
  { name: 'Madurai', incidents: 200, resolved: 980 },
  { name: 'Salem', incidents: 278, resolved: 390 },
  { name: 'Erode', incidents: 189, resolved: 480 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Analytics = ({ isDarkMode }) => {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({
    total: '0',
    avg_response: '0m',
    active_hotspots: '0',
    resolution_rate: '0%',
    model_accuracy: '0%',
    training_set: '0'
  });
  const [aiStatus, setAiStatus] = useState("Checking...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/analytics")
      .then(res => res.json())
      .then(resData => {
        setData(resData.chart_data);
        setStats({
          total: resData.stats.total.toLocaleString(),
          avg_response: resData.stats.avg_response,
          active_hotspots: resData.stats.active_hotspots,
          resolution_rate: resData.stats.resolution_rate,
          model_accuracy: resData.stats.model_accuracy,
          training_set: resData.stats.training_set
        });
        setAiStatus(resData.ai_status);
        setLoading(false);
      })
      .catch(err => {
        console.error("Analytics fetch failed", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className={`h-full flex items-center justify-center ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'}`}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-bold animate-pulse">Processing Spatial Dataset...</span>
      </div>
    </div>
  );

  return (
    <div className={`p-6 overflow-y-auto h-full ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'}`}>
      <motion.div 
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
        className="max-w-7xl mx-auto space-y-8"
      >
        <motion.div 
          variants={{
            hidden: { opacity: 0, y: -20 },
            show: { opacity: 1, y: 0 }
          }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h1 className="text-4xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">Spatial Analytics</h1>
            <p className="text-slate-500 mt-1 font-medium">Detailed breakdown of regional incident telemetry</p>
          </div>
          <div className="flex gap-3">
            <div className={`px-4 py-2 backdrop-blur-xl rounded-2xl shadow-sm border flex items-center gap-2 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-100'}`}>
              <div className={`w-2 h-2 rounded-full ${aiStatus === "Ready" ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
              <span className="text-xs font-black uppercase tracking-tighter">AI Engine: {aiStatus}</span>
            </div>
            <div className={`px-4 py-2 backdrop-blur-xl rounded-2xl shadow-sm border flex items-center gap-2 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-100'}`}>
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span className="text-xs font-black uppercase tracking-tighter">Encrypted Data Hub</span>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Incidents', value: stats.total, change: '+12%', icon: BarChart3, color: 'blue' },
            { label: 'Model Accuracy', value: stats.model_accuracy, change: 'Optimal', icon: TrendingUp, color: 'green' },
            { label: 'Active Regions', value: stats.active_hotspots, change: '+2', icon: AlertTriangle, color: 'orange' },
            { label: 'AI Training Set', value: stats.training_set, change: 'Verified', icon: ShieldCheck, color: 'purple' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 20 },
                show: { opacity: 1, scale: 1, y: 0 }
              }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`p-6 rounded-[32px] border backdrop-blur-xl transition-all duration-300 ${isDarkMode ? 'bg-slate-800/50 border-slate-700 shadow-2xl shadow-blue-900/10' : 'bg-white/80 border-slate-100 shadow-xl shadow-slate-200/50'}`}
            >
              <div className="flex justify-between items-start">
                <div className={`p-3 rounded-2xl ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-50'} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color === 'blue' ? 'text-blue-500' : stat.color === 'green' ? 'text-emerald-500' : stat.color === 'orange' ? 'text-orange-500' : 'text-purple-500'}`} />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="mt-6">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                <h3 className="text-3xl font-black mt-1 tracking-tighter">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div 
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 }
            }}
            whileHover={{ scale: 1.01 }}
            className={`p-8 rounded-[40px] border backdrop-blur-xl transition-all duration-500 ${isDarkMode ? 'bg-slate-800/50 border-slate-700 shadow-2xl' : 'bg-white/90 border-slate-100 shadow-xl shadow-slate-200/40'}`}
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black tracking-tight">Incident Distribution</h3>
              <div className="p-2 bg-blue-500/10 rounded-xl">
                <BarChart3 className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#f1f5f9'} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', fontWeight: 'bold' }}
                    cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                  />
                  <Bar dataKey="incidents" fill="#3b82f6" radius={[10, 10, 10, 10]} barSize={24} />
                  <Bar dataKey="resolved" fill="#10b981" radius={[10, 10, 10, 10]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            variants={{
              hidden: { opacity: 0, x: 20 },
              show: { opacity: 1, x: 0 }
            }}
            whileHover={{ scale: 1.01 }}
            className={`p-8 rounded-[40px] border backdrop-blur-xl transition-all duration-500 ${isDarkMode ? 'bg-slate-800/50 border-slate-700 shadow-2xl' : 'bg-white/90 border-slate-100 shadow-xl shadow-slate-200/40'}`}
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black tracking-tight">Temporal Trends</h3>
              <div className="p-2 bg-emerald-500/10 rounded-xl">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#f1f5f9'} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 800, fill: '#94a3b8' }} />
                  <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#0f172a' : '#ffffff', borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', fontWeight: 'bold' }} />
                  <Line type="monotone" dataKey="incidents" stroke="#3b82f6" strokeWidth={4} dot={{ r: 0 }} activeDot={{ r: 8, strokeWidth: 4, stroke: '#fff' }} />
                  <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={4} dot={{ r: 0 }} activeDot={{ r: 8, strokeWidth: 4, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
