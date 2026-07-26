import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Sparkles, Zap, BrainCircuit, Activity } from 'lucide-react';

export const TitleSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header section */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center space-x-2">
              <span>DOME</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-medium border border-emerald-500/30">v2.4 Enterprise</span>
            </h1>
            <p className="text-xs text-slate-400 font-mono tracking-wider uppercase">Data-Center Optimization & Monitoring Engine</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>PROJECT EXECUTIVE OVERVIEW</span>
        </div>
      </div>

      {/* Main Content Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto z-10">
        {/* Left Column: Overview & Value Prop */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="space-y-3">
            <span className="text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">System Capabilities</span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Next-Gen Autonomous Data Center Operations
            </h2>
          </div>
          <p className="text-slate-300 text-base leading-relaxed font-normal">
            DOME is a real-time digital twin platform built to maximize energy efficiency, eliminate thermal risk, and automate workload placement across enterprise infrastructure.
          </p>
          <div className="pt-4 flex items-center space-x-6 text-sm text-slate-400">
            <div>
              <span className="block text-2xl font-bold text-white font-mono">30%</span>
              <span className="text-xs uppercase tracking-wider text-slate-400">PUE Reduction Target</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-800" />
            <div>
              <span className="block text-2xl font-bold text-emerald-400 font-mono">&lt; 100ms</span>
              <span className="text-xs uppercase tracking-wider text-slate-400">Telemetry Stream Delay</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Key Operational Pillars */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7 space-y-6 pl-0 lg:pl-8 border-l-0 lg:border-l border-slate-800/80"
        >
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold mb-6">
            Architecture Core Pillars
          </h3>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 group">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                <Zap className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">Real-Time Telemetry & Spatial Heatmaps</h4>
                <p className="text-sm text-slate-400 leading-relaxed">Continuous WebSocket streaming ingests sensor metrics to dynamically map thermal hot-spots across facility rack zones.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 group">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-teal-400 group-hover:border-teal-500/40 transition-colors">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white group-hover:text-teal-400 transition-colors">Predictive ML & Excursion Forecasting</h4>
                <p className="text-sm text-slate-400 leading-relaxed">XGBoost regression models project PUE efficiency and individual rack temperatures up to 24 hours in advance.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 group">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                <Activity className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">Copilot & Generative Intelligence</h4>
                <p className="text-sm text-slate-400 leading-relaxed">Context-aware OpenRouter LLM agent executes analytical tools to answer facility questions and recommend actions.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer / Navigation hint */}
      <div className="flex justify-between items-center text-xs text-slate-400 font-mono border-t border-slate-900 pt-6 z-10">
        <span>SLIDE 01 / 17</span>
        <span>NAVIGATE WITH ARROW KEYS OR CLICK CONTROLS</span>
      </div>
    </div>
  );
};
