import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Settings as SettingsIcon, 
  Save, 
  CheckCircle2, 
  Building2, 
  Zap, 
  Thermometer, 
  Sparkles, 
  Moon, 
  Sun,
  BookOpen,
  LayoutGrid,
  FileText,
  Server,
  Activity,
  ShieldAlert,
  Database,
  Cpu,
  LineChart,
  Target,
  Rocket,
  Code2,
  Workflow,
  Leaf,
  Network,
  BrainCircuit
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../contexts/AppContext';
import { UserSettings } from '../../types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
};

// Animated Data Flow Dot Component
const DataDot = ({ delay = 0, color = "bg-emerald-400" }) => (
  <motion.div
    className={`absolute w-2 h-2 rounded-full ${color} shadow-[0_0_8px_rgba(16,185,129,0.8)]`}
    animate={{ x: [0, 100, 200], opacity: [0, 1, 0] }}
    transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: delay }}
  />
);

// Animated Architecture Diagram
const ArchitectureDiagram = () => {
  return (
    <div className="relative w-full bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 my-8 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between relative max-w-4xl mx-auto">
        <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-slate-200 dark:bg-slate-700 -translate-y-1/2 z-0">
           <motion.div 
             className="absolute top-[-3px] left-0 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"
             animate={{ left: ["0%", "100%"] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
           />
           <motion.div 
             className="absolute top-[-3px] left-0 w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"
             animate={{ left: ["0%", "100%"] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
           />
           <motion.div 
             className="absolute top-[-3px] left-0 w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
             animate={{ left: ["100%", "0%"] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1.5 }}
           />
        </div>

        <motion.div whileHover={{ scale: 1.05, y: -5 }} className="relative z-10 flex flex-col items-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg w-40 mb-8 md:mb-0">
          <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-500 flex items-center justify-center mb-3 shadow-inner"><Activity className="w-6 h-6" /></div>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 text-center">1. Data Ingestion</span>
          <span className="text-[10px] text-slate-500 mt-1 text-center">Sensors & Servers</span>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05, y: -5 }} className="relative z-10 flex flex-col items-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-purple-200 dark:border-purple-900/50 shadow-[0_0_15px_rgba(168,85,247,0.15)] w-40 mb-8 md:mb-0">
          <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-500 flex items-center justify-center mb-3 shadow-inner"><Server className="w-6 h-6" /></div>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 text-center">2. Backend API</span>
          <span className="text-[10px] text-slate-500 mt-1 text-center">FastAPI Processing</span>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05, y: -5 }} className="relative z-10 flex flex-col items-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-emerald-200 dark:border-emerald-900/50 shadow-[0_0_15px_rgba(16,185,129,0.15)] w-40 mb-8 md:mb-0">
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-500 flex items-center justify-center mb-3 shadow-inner"><BrainCircuit className="w-6 h-6" /></div>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 text-center">3. ML Inference</span>
          <span className="text-[10px] text-slate-500 mt-1 text-center">AI Predictions</span>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05, y: -5 }} className="relative z-10 flex flex-col items-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-amber-200 dark:border-amber-900/50 shadow-[0_0_15px_rgba(245,158,11,0.15)] w-40">
          <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-500 flex items-center justify-center mb-3 shadow-inner"><LayoutGrid className="w-6 h-6" /></div>
          <span className="text-sm font-bold text-slate-800 dark:text-slate-200 text-center">4. Client UI</span>
          <span className="text-[10px] text-slate-500 mt-1 text-center">React Dashboard</span>
        </motion.div>
      </div>
    </div>
  );
};

// Animated Model Visualizer
const ModelVisualizer = ({ type }: { type: 'energy' | 'anomaly' | 'thermal' }) => {
  const color = type === 'energy' ? 'bg-amber-500' : type === 'anomaly' ? 'bg-rose-500' : 'bg-blue-500';

  return (
    <div className="h-24 w-full bg-slate-100 dark:bg-slate-950 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between w-3/4">
        <div className="flex flex-col space-y-2">
          {[0, 1, 2].map(i => (
            <motion.div key={`in-${i}`} className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-600" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }} />
          ))}
        </div>
        <div className="flex-1 h-[2px] bg-slate-200 dark:bg-slate-800 mx-4 relative">
          <motion.div className={`absolute top-[-2px] left-0 w-1.5 h-1.5 rounded-full ${color} shadow-[0_0_5px_currentColor]`} animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }} />
          <motion.div className={`absolute top-[-2px] left-0 w-1.5 h-1.5 rounded-full ${color} shadow-[0_0_5px_currentColor]`} animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.75 }} />
        </div>
        <motion.div className={`w-8 h-8 rounded-lg ${color} bg-opacity-20 flex items-center justify-center border border-${color.replace('bg-', '')}`} animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <Network className={`w-4 h-4 text-${color.replace('bg-', '')}`} />
        </motion.div>
        <div className="flex-1 h-[2px] bg-slate-200 dark:bg-slate-800 mx-4 relative">
          <motion.div className={`absolute top-[-2px] left-0 w-2 h-2 rounded-full ${color} shadow-[0_0_8px_currentColor]`} animate={{ left: ["0%", "100%"], opacity: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear", delay: 0.5 }} />
        </div>
        <motion.div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_10px_currentColor]`} animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 1 }} />
      </div>
    </div>
  );
};

export const SettingsPage: React.FC = () => {
  const { userSettings, updateUserSettings, theme, toggleTheme } = useApp();
  const [formData, setFormData] = useState<UserSettings>(userSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'docs'>('config');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex items-center space-x-3 relative z-10">
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 shadow-inner">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider">System Configuration & Knowledge Base</h2>
            <div className="text-xs text-slate-500 dark:text-slate-400">Manage data center settings or read the comprehensive project documentation</div>
          </div>
        </div>

        <div className="flex items-center space-x-3 relative z-10">
          <Link to="/presentation" className="flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 transition-all hover:scale-105 active:scale-95 space-x-2 mr-4">
            <Sparkles className="w-4 h-4" />
            <span>Start Pitch Deck</span>
          </Link>

          {/* Tabs */}
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex space-x-1 shadow-inner border border-slate-200 dark:border-slate-700/50">
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeTab === 'config'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-md scale-105'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              Settings
            </button>
            <button
              onClick={() => setActiveTab('docs')}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                activeTab === 'docs'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-500/20 scale-105'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Project Documentation
            </button>
          </div>
          
          {activeTab === 'config' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-colors flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </motion.button>
          )}
        </div>
      </div>

      {activeTab === 'config' && savedSuccess && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Settings saved successfully to persistent local storage.</span>
        </motion.div>
      )}

      {activeTab === 'config' ? (
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
          {/* Theme Selection Banner */}
          <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                {theme === 'dark' ? <Moon className="w-4 h-4 text-amber-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">UI Appearance Theme Mode</h3>
              </div>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase bg-emerald-100 dark:bg-emerald-950/50 px-2 py-1 rounded">Current: {theme} Mode</span>
            </div>
            <div className="flex items-center space-x-4 pt-1">
              <button type="button" onClick={() => { if (theme !== 'light') toggleTheme(); }} className={`flex-1 p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${theme === 'light' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-500/20 shadow-md' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750'}`}><Sun className="w-4 h-4 text-amber-500" /><span>Light Theme (Crisp White)</span></button>
              <button type="button" onClick={() => { if (theme !== 'dark') toggleTheme(); }} className={`flex-1 p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${theme === 'dark' ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400 ring-2 ring-emerald-500/20 shadow-md' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-750'}`}><Moon className="w-4 h-4 text-amber-400" /><span>Dark Theme (Neutral Carbon)</span></button>
            </div>
          </motion.div>

          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            {/* General Settings */}
            <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <Building2 className="w-4 h-4 text-emerald-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">General Facility Settings</h3>
              </div>
              <div className="space-y-3">
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Default Data Center:</label><input type="text" value={formData.dcName} onChange={(e) => setFormData({ ...formData, dcName: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" /></div>
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Timezone:</label><input type="text" value={formData.timezone} onChange={(e) => setFormData({ ...formData, timezone: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" /></div>
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Measurement Units:</label><select value={formData.units} onChange={(e) => setFormData({ ...formData, units: e.target.value as any })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"><option value="Metric (°C, kW)">Metric (°C, kW)</option><option value="Imperial (°F, kW)">Imperial (°F, kW)</option></select></div>
              </div>
            </motion.div>

            {/* Energy & Financial Thresholds */}
            <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <Zap className="w-4 h-4 text-amber-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Energy & Tariff Thresholds</h3>
              </div>
              <div className="space-y-3">
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Electricity Tariff Rate ($/kWh):</label><input type="number" step="0.01" value={formData.electricityCostPerKwh} onChange={(e) => setFormData({ ...formData, electricityCostPerKwh: Number(e.target.value) })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" /></div>
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Peak Facility Power Warning Threshold (kW):</label><input type="number" value={formData.peakPowerThresholdKw} onChange={(e) => setFormData({ ...formData, peakPowerThresholdKw: Number(e.target.value) })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all" /></div>
              </div>
            </motion.div>

            {/* Thermal Limits */}
            <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <Thermometer className="w-4 h-4 text-rose-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Thermal Safety Limits</h3>
              </div>
              <div className="space-y-3">
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Rack Warning Temperature Threshold (°C):</label><input type="number" value={formData.warningTempC} onChange={(e) => setFormData({ ...formData, warningTempC: Number(e.target.value) })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all" /></div>
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Rack Critical Temperature Limit (°C):</label><input type="number" value={formData.criticalTempC} onChange={(e) => setFormData({ ...formData, criticalTempC: Number(e.target.value) })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition-all" /></div>
              </div>
            </motion.div>

            {/* AI & Optimization Preferences */}
            <motion.div variants={itemVariants} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">AI Engine Preferences</h3>
              </div>
              <div className="space-y-3">
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">Optimization Objective:</label><select value={formData.optimizationPreference} onChange={(e) => setFormData({ ...formData, optimizationPreference: e.target.value as any })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"><option value="Balanced">Balanced (Energy vs SLA)</option><option value="Maximum Energy Savings">Maximum Energy Savings</option><option value="SLA & Performance First">SLA & Performance First</option></select></div>
                <div><label className="text-slate-500 dark:text-slate-400 font-semibold mb-1 block">AI Risk Tolerance:</label><select value={formData.riskTolerance} onChange={(e) => setFormData({ ...formData, riskTolerance: e.target.value as any })} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"><option value="Conservative">Conservative (Low Risk Only)</option><option value="Moderate">Moderate</option><option value="Aggressive">Aggressive (Max Optimization)</option></select></div>
              </div>
            </motion.div>
          </form>
        </motion.div>
      ) : (
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-12">
          
          {/* Hero Section */}
          <motion.div variants={itemVariants} className="relative rounded-3xl bg-slate-900 dark:bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden p-8 md:p-16">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/20 blur-[100px]" />
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.15, 0.1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-500/20 blur-[100px]" />
            </div>

            <div className="relative z-10 text-center max-w-4xl mx-auto space-y-6">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 text-emerald-400 mb-2 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <BookOpen className="w-10 h-10" />
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
                DOME <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">AI OS</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
                The ultimate Intelligence Layer for Hyper-Scale Data Centers. DOME bridges the gap between raw hardware telemetry and autonomous facility management, slashing cooling costs and preventing critical thermal failures using predictive Machine Learning.
              </p>
            </div>
          </motion.div>

          {/* Section 1: The Problem & Solution */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-900/30">
              <h3 className="text-2xl font-bold text-rose-700 dark:text-rose-400 mb-4 flex items-center"><Target className="w-6 h-6 mr-3" /> The Problem (Why We Built This)</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
                <span>Modern data centers, especially those training Large Language Models (LLMs), consume massive amounts of energy. Traditional cooling systems are reactive—they wait for servers to get hot before turning up the fans.</span>
                <br/><br/>
                <span>This results in:</span>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Wasted Energy:</strong> Over-cooling facilities "just in case".</li>
                  <li><strong>Hardware Throttling:</strong> Spikes in compute load cause thermal limits to be hit before cooling catches up, slowing down critical AI training jobs.</li>
                  <li><strong>High PUE:</strong> Poor Power Usage Effectiveness scores affecting ESG and sustainability goals.</li>
                </ul>
              </p>
            </div>
            
            <div className="p-8 rounded-3xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30">
              <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 mb-4 flex items-center"><Rocket className="w-6 h-6 mr-3" /> The Solution (What We Built)</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed space-y-4">
                <span><strong>DOME</strong> is an AI-first operating system that sits on top of existing data center infrastructure.</span>
                <br/><br/>
                <span>It ingests thousands of telemetry data points per second (temperatures, fan speeds, CPU/GPU loads) and uses Machine Learning to:</span>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Predict the Future:</strong> Know what temperatures will be in 30 minutes.</li>
                  <li><strong>Act Proactively:</strong> Pre-cool specific racks *before* heavy ML training jobs start.</li>
                  <li><strong>Orchestrate Workloads:</strong> Move heavy processing jobs to cooler zones of the datacenter automatically, balancing the thermal load.</li>
                </ul>
              </p>
            </div>
          </motion.div>

          {/* Architecture Section */}
          <motion.div variants={itemVariants}>
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center"><Workflow className="w-8 h-8 mr-3 text-blue-500" /> How It Works: System Architecture</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-2">DOME utilizes a decoupled microservices architecture designed for real-time, high-throughput streaming.</p>
            </div>
            <ArchitectureDiagram />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">1. The Telemetry Pipeline</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">We simulate a massive datacenter environment generating thousands of metrics per second. This data (CPU loads, GPU temps, Fan RPMs) is sent via HTTP to our FastAPI backend, ensuring non-blocking, async processing.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">2. AI Inference Engine</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">The backend passes the live data stream into our serialized Machine Learning models (loaded via Joblib). The models generate instant predictions for thermal risk and anomalies.</p>
              </div>
            </div>
          </motion.div>

          {/* Technology Stack Section */}
          <motion.div variants={itemVariants} className="pt-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center mb-6"><Code2 className="w-8 h-8 mr-3 text-purple-500" /> The Technology Stack (And Why We Chose It)</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center mb-6"><LayoutGrid className="w-6 h-6" /></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Frontend Layer</h3>
                <ul className="space-y-4">
                  <li><strong>React 18 & TypeScript:</strong> Selected for strict type-safety when handling complex nested telemetry JSON objects, eliminating runtime errors.</li>
                  <li><strong>Vite:</strong> Chosen over Webpack for its blazing fast Hot Module Replacement during development.</li>
                  <li><strong>Tailwind CSS:</strong> Allowed us to rapidly build a fully responsive, dark-mode compliant dashboard without writing custom CSS files.</li>
                  <li><strong>Recharts & Framer Motion:</strong> Crucial for smooth, hardware-accelerated data visualization and premium UI micro-interactions.</li>
                </ul>
              </div>

              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 text-purple-500 flex items-center justify-center mb-6"><Server className="w-6 h-6" /></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Backend API Layer</h3>
                <ul className="space-y-4">
                  <li><strong>Python FastAPI:</strong> Chosen specifically because it is asynchronous by default. When handling thousands of server pings per second, FastAPI outperforms traditional Django/Flask heavily.</li>
                  <li><strong>SQLAlchemy ORM:</strong> Provides an abstraction layer, allowing us to interact with the database using Python objects rather than raw SQL, speeding up development.</li>
                  <li><strong>SQLite:</strong> Used for the current phase for maximum portability without requiring users to spin up external PostgreSQL or Redis instances.</li>
                </ul>
              </div>

              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center mb-6"><BrainCircuit className="w-6 h-6" /></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Machine Learning Engine</h3>
                <ul className="space-y-4">
                  <li><strong>Scikit-Learn:</strong> The industry standard for data preprocessing, scaling, and our Random Forest / Isolation Forest models.</li>
                  <li><strong>XGBoost:</strong> Selected for energy forecasting. Tree-based gradient boosting models currently dominate deep learning for structured, tabular time-series data.</li>
                  <li><strong>Pandas & NumPy:</strong> Used for rapid vector operations to transform raw JSON streams into structured feature matrices required by the models.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Machine Learning Deep Dive */}
          <motion.div variants={itemVariants} className="pt-8">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-4">The Machine Learning Engine Deep Dive</h2>
            <p className="text-slate-500 dark:text-slate-400 text-center max-w-3xl mx-auto text-base mb-12">
              Instead of relying on simple "IF Temperature {'>'} 80°C THEN Alert", Aura Energy relies on Machine Learning to understand complex, multi-variable relationships across the facility.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                {
                  id: 'energy',
                  title: "Energy Forecaster",
                  icon: <Zap className="w-6 h-6" />,
                  color: "amber",
                  algo: "XGBRegressor",
                  target: "Power (kW)",
                  desc: "Predicts future energy consumption. It analyzes the relationship between upcoming scheduled workloads, current cooling demands, and historical power trends. This allows the system to cap power usage before hitting expensive peak tariff penalties."
                },
                {
                  id: 'anomaly',
                  title: "Anomaly Detector",
                  icon: <ShieldAlert className="w-6 h-6" />,
                  color: "rose",
                  algo: "IsolationForest",
                  target: "Outliers",
                  desc: "An unsupervised model that doesn't need labeled 'failure' data. It maps normal operating behavior in high-dimensional space. If a server starts drawing 500W while the CPU is idle, it instantly isolates it as a geometric outlier and alerts operators of potential hardware failure."
                },
                {
                  id: 'thermal',
                  title: "Thermal Predictor",
                  icon: <Thermometer className="w-6 h-6" />,
                  color: "blue",
                  algo: "RandomForestRegressor",
                  target: "Temp (+30m)",
                  desc: "Forecasts hardware temperatures 30 minutes into the future. By knowing a rack will hit 90°C in half an hour based on a new AI training job, the OS can preemptively ramp up CRAC (cooling) units locally, preventing thermal throttling entirely."
                }
              ].map((model, i) => (
                <motion.div key={i} variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} className="relative overflow-hidden p-6 md:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl group flex flex-col">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-${model.color}-500/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110`}></div>
                  
                  <div className="flex items-center space-x-4 mb-6 relative z-10">
                    <div className={`inline-flex p-3 rounded-xl bg-${model.color}-100 dark:bg-${model.color}-900/30 text-${model.color}-600 dark:text-${model.color}-400 shadow-sm`}>{model.icon}</div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{model.title}</h3>
                  </div>

                  <ModelVisualizer type={model.id as any} />
                  
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-8 flex-grow">{model.desc}</p>

                  <div className="space-y-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-bold uppercase tracking-wider">Algorithm</span>
                      <span className="font-mono text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">{model.algo}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-500 font-bold uppercase tracking-wider">Target Output</span>
                      <span className={`font-mono text-${model.color}-700 dark:text-${model.color}-400 bg-${model.color}-50 dark:bg-${model.color}-950 border border-${model.color}-200 dark:border-${model.color}-800 px-2 py-1 rounded font-bold`}>{model.target}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Core Modules Breakdown */}
          <motion.div variants={itemVariants} className="pt-8 pb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center mb-8"><LayoutGrid className="w-8 h-8 mr-3 text-emerald-500" /> Complete Feature Breakdown</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center"><LineChart className="w-5 h-5 mr-2 text-blue-500" /> Predictions & Forecasting</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  The Predictions module is the proactive heart of Aura Energy. By utilizing time-series forecasting, it projects facility power usage and thermal limits into the future. 
                  This is crucial because cooling massive data halls takes time. By knowing what will happen 30-60 minutes in advance, the facility can gradually adjust cooling rather than panic-blasting AC units (which wastes massive amounts of energy).
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center"><Leaf className="w-5 h-5 mr-2 text-emerald-500" /> Sustainability & ESG</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Regulatory requirements for data centers are tightening globally. The Sustainability module tracks real-time PUE (Power Usage Effectiveness) and calculates actual Carbon Emissions (kg CO2) based on the current grid energy mix. It allows stakeholders to instantly pull automated ESG reports rather than compiling data manually for months.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center"><Cpu className="w-5 h-5 mr-2 text-purple-500" /> Workload Orchestration</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Not all servers are equal. If Rack A is running dangerously hot while Rack B is idling in a cool zone, the Workload Orchestrator detects this imbalance. 
                  It communicates with Kubernetes or the hypervisor to live-migrate heavy AI Inference or LLM Training jobs from Rack A to Rack B, balancing the thermal load across the physical facility.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full"></div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center"><Activity className="w-5 h-5 mr-2 text-amber-500" /> Interactive Simulation Lab</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Operators cannot afford to test theories in production. The Simulation Lab allows operators to inject "What-If" scenarios into the AI engine. 
                  "What happens if outside temperatures hit 45°C?" or "What if cooling unit #3 fails?" The simulation generates an exact prediction of the facility's reaction, allowing operators to plan emergency protocols safely.
                </p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      )}
    </div>
  );
};
