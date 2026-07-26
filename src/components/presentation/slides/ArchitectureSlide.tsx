import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, BrainCircuit, LayoutGrid, ArrowRight, Zap, ShieldCheck, Cpu } from 'lucide-react';

export const ArchitectureSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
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
            Decoupled High-Throughput Intelligence Engine
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 04 / 17</span>
        </div>
      </div>

      {/* End-to-End Pipeline Visualization */}
      <div className="my-auto z-10 space-y-10">
        
        {/* Animated Process Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          
          {/* Connecting Animated Line */}
          <div className="hidden md:block absolute top-1/2 left-[12%] right-[12%] h-[2px] bg-slate-800 -translate-y-1/2 z-0">
            <motion.div 
              className="absolute top-[-3px] left-0 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#10b981]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute top-[-3px] left-0 w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_12px_#14b8a6]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear", delay: 2 }}
            />
          </div>

          {/* Node 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-semibold">Layer 01</span>
              <h3 className="text-base font-bold text-white">Telemetry & Storage</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              SQLite WAL-mode engine ingesting 500ms sensor ticks across power, thermal, and airflow channels.
            </p>
          </motion.div>

          {/* Node 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block font-semibold">Layer 02</span>
              <h3 className="text-base font-bold text-white">FastAPI Event Bus</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Asynchronous WebSocket broadcaster pushing live telemetry states to connected clients with &lt;50ms latency.
            </p>
          </motion.div>

          {/* Node 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-semibold">Layer 03</span>
              <h3 className="text-base font-bold text-white">ML Inference Core</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              XGBoost regressors calculating PUE trends & OpenRouter LLMs performing autonomous tool calls.
            </p>
          </motion.div>

          {/* Node 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="relative z-10 bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center font-bold">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-teal-400 uppercase tracking-widest block font-semibold">Layer 04</span>
              <h3 className="text-base font-bold text-white">Reactive React UI</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Vite-powered React SPA updating live 2D spatial heatmaps, prediction charts, and telemetry KPI cards.
            </p>
          </motion.div>

        </div>

        {/* Detailed In-Depth Architecture Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-900">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>1. Zero-Polling Streaming</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Traditional HTTP polling wastes bandwidth. DOME utilizes persistent WebSocket connections (`ws://host/ws/telemetry`) to push state delta objects immediately upon sensor mutation.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <BrainCircuit className="w-4 h-4 text-teal-400" />
              <span>2. Multi-Model Pipeline</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Separation of concerns between lightweight statistical models for rapid 500ms anomaly detection and heavy XGBoost regression models for 24-hour predictive trend forecasting.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>3. Agentic Tool Calling</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              The AI Copilot does not hallucinate state. It calls deterministic backend functions (`get_current_energy`, `optimize_chiller_setpoint`) to query actual database parameters before answering.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>DOME ENTERPRISE SYSTEM ARCHITECTURE</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
