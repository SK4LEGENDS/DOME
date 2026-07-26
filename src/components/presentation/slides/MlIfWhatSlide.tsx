import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, Cpu, Zap, Activity } from 'lucide-react';

export const MlIfWhatSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-teal-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <ShieldAlert className="w-4 h-4" />
            <span>MODEL 03 OF 04 • ALGORITHM OVERVIEW</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Isolation Forest Anomaly Detector (mdl-if-03)
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 10 / 17</span>
        </div>
      </div>

      {/* Grid: Left Core Concept, Right Selection Rationale */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: What is Isolation Forest */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-teal-950 text-teal-300 rounded-full border border-teal-800">
              UNSUPERVISED ANOMALY
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">What is Isolation Forest Engine?</h3>
            <p className="text-xs text-teal-400 font-mono">Unsupervised Outlier Isolation via Random Feature Splitting</p>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Isolation Forest explicitly isolates anomalies instead of profiling normal data points. It randomly selects a feature and splits values between the minimum and maximum. Because anomalies require fewer splits to isolate, they appear closer to the root of the partition trees.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">OUTPUT METRIC</span>
              <span className="text-sm font-bold text-teal-400 font-mono">Anomaly Score (0.0 - 1.0)</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">LEARNING TYPE</span>
              <span className="text-sm font-bold text-white font-mono">Zero-Label Unsupervised</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Why Isolation Forest & Selection Rationale */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold">Selection Rationale</span>
            <h3 className="text-2xl font-bold text-white">Why Isolation Forest for Data Center Outliers?</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">No Labeled Historical Failure Data Needed</strong>
                <p className="text-xs text-slate-400 mt-0.5">Detects unprecedented hardware failures or power anomalies without requiring previous failure logs.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Low Linear Time Complexity O(n)</strong>
                <p className="text-xs text-slate-400 mt-0.5">Scales effortlessly across thousands of concurrent server telemetry streams simultaneously.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Multi-Sensor Feature Correlation</strong>
                <p className="text-xs text-slate-400 mt-0.5">Detects subtle multi-variate anomalies (e.g., normal power + normal temp, but unexpected ratio).</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 03: ISOLATION FOREST ANOMALY DETECTOR • ALGORITHM & SELECTION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
