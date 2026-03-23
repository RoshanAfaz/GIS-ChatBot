import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Filter, Search, MoreVertical, AlertCircle, ShieldCheck, ShieldX, MapPin, CheckCircle2, Clock } from 'lucide-react';

const REPORTS = [
  { id: 'R-7281', title: 'Accident Cluster #104', location: 'Gandhipuram, CBE', date: '2026-03-14', priority: 'High', status: 'In Review' },
  { id: 'R-7282', title: 'Road Maintenance Log', location: 'Hope College, CBE', date: '2026-03-14', priority: 'Medium', status: 'Completed' },
  { id: 'R-7283', title: 'Traffic Congestion Analytics', location: 'Avinashi Road, CBE', date: '2026-03-13', priority: 'High', status: 'Active' },
  { id: 'R-7284', title: 'Infrastructure Breach', location: 'RS Puram, CBE', date: '2026-03-13', priority: 'Critical', status: 'Escalated' },
  { id: 'R-7285', title: 'Water Level Telemetry', location: 'Singanallur Lake', date: '2026-03-12', priority: 'Low', status: 'Stable' },
  { id: 'R-7286', title: 'Emergency Service Response', location: 'Peelamedu, CBE', date: '2026-03-12', priority: 'High', status: 'Completed' },
];

const Reports = ({ isDarkMode }) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then(res => res.json())
      .then(data => {
        setReports(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Reports fetch failed", err);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className={`h-full flex items-center justify-center ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'}`}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-bold animate-pulse">Syncing Incident Database...</span>
      </div>
    </div>
  );

  return (
    <div className={`p-6 h-full flex flex-col ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-800'}`}>
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Incident Reports</h1>
            <p className="text-slate-500 mt-1">Manage and export system-generated spatial reports</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-2xl font-bold shadow-lg shadow-brand-blue/20 hover:bg-blue-600 transition-all active:scale-95">
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>

        {/* Filters */}
        <div className={`p-4 rounded-2xl border flex flex-col md:flex-row gap-4 items-center justify-between ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-sm'}`}>
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search reports by ID, location or title..." 
              className={`w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-all ${isDarkMode ? 'bg-slate-700 border-slate-600 focus:border-blue-500' : 'bg-slate-50 border-slate-200 focus:border-blue-400'}`}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <button className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border ${isDarkMode ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className={`flex-1 rounded-[32px] border overflow-hidden transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}>
          <div className="overflow-x-auto h-full">
            <table className="w-full text-left border-collapse">
              <thead className={`sticky top-0 z-10 ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Report ID</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    Location
                  </th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Priority</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {REPORTS.map((report, i) => (
                  <motion.tr 
                    key={report.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className={`group hover:bg-slate-50/50 transition-colors ${isDarkMode ? 'hover:bg-slate-700/50' : ''}`}
                  >
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-blue-500 flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" />
                        {report.id}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{report.title}</p>
                        <p className="text-[10px] text-slate-400">{report.date}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-xs text-slate-600 dark:text-slate-400">{report.location}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1 w-fit ${
                        report.priority === 'Critical' ? 'bg-red-100 text-red-600' :
                        report.priority === 'High' ? 'bg-orange-100 text-orange-600' :
                        'bg-blue-100 text-blue-600'
                      }`}>
                        {report.priority === 'Critical' && <ShieldX className="w-2.5 h-2.5" />}
                        {report.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {report.status === 'Completed' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-orange-500" />
                        )}
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{report.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-400">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
