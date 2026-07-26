import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';

export const MlIfHowSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-teal-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <ShieldAlert className="w-4 h-4" />
            <span>MODEL 03 OF 04 • SYSTEM IMPLEMENTATION</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Isolation Forest in DOME: Real-Time Anomaly Scoring
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 11 / 17</span>
        </div>
      </div>

      {/* Grid: Left Execution Routine, Right Anomaly Response Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: Pipeline Steps */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-teal-400 uppercase tracking-widest font-semibold">Real-Time Ingestion</span>
            <h3 className="text-2xl font-bold text-white">How it Works in DOME</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-teal-400 font-mono font-bold">
                <span>1. 500ms Sensor Tick Streaming</span>
                <span className="text-[10px] text-slate-500 font-normal">WebSocket</span>
              </div>
              <p className="text-slate-300">FastAPI streams continuous sensor vectors (power, temp, fan RPM) directly to the in-memory Isolation Forest scorer.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>2. Anomaly Score Computation</span>
                <span className="text-[10px] text-slate-500 font-normal">Scikit-Learn</span>
              </div>
              <p className="text-slate-300">Computes path length score S(x, n). Scores &gt; 0.65 trigger high-priority warnings.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-rose-400 font-mono font-bold">
                <span>3. Automated Alert & Audit Log</span>
                <span className="text-[10px] text-slate-500 font-normal">Database</span>
              </div>
              <p className="text-slate-300">Persists detected anomalies into `anomaly_records` table and notifies UI Toast alerts & Energy AI Copilot.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Live Anomaly Records Visualizer */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7 space-y-4"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-semibold flex items-center space-x-2">
              <Activity className="w-4 h-4 text-teal-400" />
              <span>Real-Time Isolation Forest Scored Incident Stream</span>
            </span>
          </div>

          <div className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-white flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Live Flagged Sensor Outliers</span>
              </span>
              <span className="text-[10px] font-mono text-teal-400 bg-teal-950 px-2 py-0.5 rounded border border-teal-900">mdl-if-03 ACTIVE</span>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-rose-900/40 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-rose-400 font-bold">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span>RACK R09: Unexpected Power Spike (+42.8 kW)</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Sensor: Power_kW | Time: 14:02:11 UTC</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-rose-400 bg-rose-950 px-2 py-1 rounded border border-rose-800">SCORE: 0.88</span>
                </div>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-amber-900/40 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span>COOLING UNIT C-03: CRAC Fan Speed Drop</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Sensor: Fan_RPM | Time: 13:45:00 UTC</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-amber-400 bg-amber-950 px-2 py-1 rounded border border-amber-800">SCORE: 0.69</span>
                </div>
              </div>

              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-emerald-900/40 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>RACK R01 - R08: Telemetry Nominal</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">32 Sensor Streams Scanning | Time: 14:03:00 UTC</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-2 py-1 rounded border border-emerald-800">SCORE: 0.12</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 03: ISOLATION FOREST ANOMALY DETECTOR • DOME IMPLEMENTATION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
