import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, BrainCircuit, LayoutGrid, ArrowRight, Zap, ShieldCheck, Cpu, Activity } from 'lucide-react';

export const ArchitectureSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-14 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Cpu className="w-4 h-4" />
            <span>SYSTEM ARCHITECTURE & DATA FLOW</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            5-Stage Intelligence & Control Engine
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 04 / 18</span>
        </div>
      </div>

      {/* End-to-End 5-Stage Pipeline Visualization */}
      <div className="my-auto z-10 space-y-8">
        
        {/* Animated Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
          
          {/* Connecting Animated Line */}
          <div className="hidden md:block absolute top-1/2 left-[8%] right-[8%] h-[2px] bg-slate-800 -translate-y-1/2 z-0">
            <motion.div 
              className="absolute top-[-3px] left-0 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#10b981]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Node 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-2"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-semibold">01. Telemetry Ingestion</span>
              <h3 className="text-sm font-bold text-white leading-tight">SQLite WAL & WebSocket</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              500ms sensor ticks across power, temp, and airflow streaming at &lt;50ms latency.
            </p>
          </motion.div>

          {/* Node 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-2"
          >
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block font-semibold">02. ML & SHAP Attribution</span>
              <h3 className="text-sm font-bold text-white leading-tight">Predictions & Confidence</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              XGBoost & Random Forest generate predictions + SHAP feature importance & confidence %.
            </p>
          </motion.div>

          {/* Node 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-purple-500/40 space-y-2 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-semibold">03. Decision Intelligence</span>
              <h3 className="text-sm font-bold text-white leading-tight">Multi-Model Fusion</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Fuses model outputs, checks SLA constraints, and ranks candidate recommendations.
            </p>
          </motion.div>

          {/* Node 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-2"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-semibold">04. Digital Twin Simulation</span>
              <h3 className="text-sm font-bold text-white leading-tight">DQN Simulation Check</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              DQN RL agent validates action safety in Digital Twin prior to HVAC hardware dispatch.
            </p>
          </motion.div>

          {/* Node 5 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-slate-800 space-y-2"
          >
            <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block font-semibold">05. Copilot & React UI</span>
              <h3 className="text-sm font-bold text-white leading-tight">Ling 3.0 & Dashboard</h3>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Energy AI Copilot explains model rationale to operators via natural language.
            </p>
          </motion.div>

        </div>

        {/* Detailed Architecture Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3 border-t border-slate-900 text-xs">
          <div className="space-y-1">
            <h4 className="font-bold text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>1. Zero-Polling WebSocket Ingestion</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Persistent WebSocket connections (`ws://host/ws/telemetry`) stream 500ms sensor state updates to client dashboards with sub-50ms latency.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-white flex items-center space-x-2">
              <BrainCircuit className="w-4 h-4 text-purple-400" />
              <span>2. Centralized Decision Intelligence</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Combines XGBoost 24h forecasts, Random Forest thermal models, and Isolation Forest anomaly scores into a single multi-objective decision matrix.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>3. Digital Twin Policy Guardrails</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              DQN Reinforcement Learning policy is trained strictly inside the Digital Twin simulator, guaranteeing zero physical risk to datacenter hardware.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>5-STAGE DECOUPLED INTELLIGENCE ENGINE • DATA PIPELINE</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
