import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, MessageSquare, Terminal, Database, Sparkles, CheckCircle2, ArrowRight, RefreshCw, Cpu } from 'lucide-react';

export const EnergyAiFlowchartSlide: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const flowSteps = [
    {
      num: "01",
      title: "User Prompt Ingestion",
      sub: "Natural Language Input",
      desc: "Operator asks: 'Check Chennai DC-01 PUE and optimize chiller if nominal.'",
      icon: MessageSquare,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/30"
    },
    {
      num: "02",
      title: "OpenRouter LLM Gateway",
      sub: "Model Router & Tool Schema",
      desc: "Routes prompt + tool schemas (get_current_energy, optimize_chiller) to Claude/Llama.",
      icon: Cpu,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/30"
    },
    {
      num: "03",
      title: "Function Tool Call Choice",
      sub: "JSON Function Binding",
      desc: "LLM emits structured tool call: get_current_energy(dc_id='dc-01').",
      icon: Terminal,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/30"
    },
    {
      num: "04",
      title: "Python Backend & DB Execution",
      sub: "SQLite & Telemetry Lookup",
      desc: "FastAPI executes database query, fetching real PUE (1.30) & temperature state.",
      icon: Database,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/30"
    },
    {
      num: "05",
      title: "Grounded Response & Action",
      sub: "Verified Answer & Control",
      desc: "LLM synthesizes grounded explanation + executes automated chiller adjustment.",
      icon: CheckCircle2,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
    }
  ];

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Bot className="w-4 h-4" />
            <span>ENERGY AI COPILOT • AGENTIC EXECUTION PIPELINE</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            How the LLM Engine Works: Interactive Flowchart
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 16 / 17</span>
        </div>
      </div>

      {/* Main Animated Flowchart Diagram */}
      <div className="my-auto z-10 space-y-8 w-full max-w-7xl mx-auto">
        
        {/* Animated Horizontal Flowchart Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
          
          {/* Connecting Animated Stream Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-1 bg-slate-800 -translate-y-1/2 z-0">
            <motion.div 
              className="absolute top-[-3px] left-0 w-3 h-3 rounded-full bg-purple-400 shadow-[0_0_12px_#c084fc]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute top-[-3px] left-0 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2.5 }}
            />
          </div>

          {/* Render 5 Flowchart Step Nodes */}
          {flowSteps.map((s, idx) => {
            const isActive = activeStep === idx;
            return (
              <motion.div
                key={s.num}
                onClick={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (idx + 1) }}
                className={`relative z-10 p-5 rounded-2xl border transition-all cursor-pointer space-y-3
                  ${isActive 
                    ? 'bg-slate-900 border-purple-500/80 shadow-[0_0_30px_rgba(168,85,247,0.25)] scale-105' 
                    : 'bg-slate-900/80 backdrop-blur-md border-slate-800 hover:border-slate-700'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl border ${s.color}`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${isActive ? 'bg-purple-950 text-purple-300 border border-purple-800' : 'text-slate-500 bg-slate-950'}`}>
                    {s.num}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-semibold">{s.sub}</span>
                  <h3 className="text-sm font-bold text-white leading-tight mt-0.5">{s.title}</h3>
                </div>

                <p className="text-[11px] text-slate-300 leading-relaxed font-normal">
                  {s.desc}
                </p>

                {isActive && (
                  <div className="w-full h-1 bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full mt-2" />
                )}
              </motion.div>
            );
          })}

        </div>

        {/* Deep Explanatory Sandbox Box below the Flowchart */}
        <div className="bg-slate-900/90 backdrop-blur-md p-6 rounded-3xl border border-slate-800 flex items-center justify-between shadow-2xl">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-2xl bg-purple-950 border border-purple-800 text-purple-400">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block font-bold">Active Flow State Demo</span>
              <p className="text-sm text-white font-medium">
                Step {flowSteps[activeStep].num}: <strong className="text-purple-300">{flowSteps[activeStep].title}</strong> — {flowSteps[activeStep].desc}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin" />
            <span>AUTOPLAYING FLOWCHART</span>
          </div>
        </div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>ENERGY AI ENGINE • ANIMATED AGENTIC FLOWCHART</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
