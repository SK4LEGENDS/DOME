import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, ShieldCheck, RefreshCw, Zap, CheckCircle2, Award, Activity, Layers } from 'lucide-react';

export const DecisionIntelligenceSlide: React.FC = () => {
  const [activeCandidate, setActiveCandidate] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCandidate((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const candidates = [
    {
      action: "Action A: Increase Chiller Setpoint +1.5°C & Aggressive Fan Cutbacks",
      pue: "PUE: 1.18",
      slaRisk: "Thermal SLA Risk: HIGH (Rack R17 predicted 71.4°C breach)",
      status: "REJECTED (SLA Constraint Breach)",
      statusColor: "text-rose-400 bg-rose-950/80 border-rose-800"
    },
    {
      action: "Action B: Dynamic Chiller Shift -0.5°C + Zone 2 Fan Boost +12%",
      pue: "PUE: 1.22",
      slaRisk: "Thermal SLA Risk: ZERO (Max Rack Temp 52.8°C)",
      status: "SELECTED RECOMMENDATION (Optimal Multi-Objective)",
      statusColor: "text-emerald-400 bg-emerald-950/80 border-emerald-800"
    },
    {
      action: "Action C: Max Cooling Blast (Chiller -3.0°C & 100% Fan RPM)",
      pue: "PUE: 1.48",
      slaRisk: "Thermal SLA Risk: ZERO (Excessive Power Overhead)",
      status: "REJECTED (Inefficient Power & Lifespan Degradation)",
      statusColor: "text-amber-400 bg-amber-950/80 border-amber-800"
    }
  ];

  const currentCand = candidates[activeCandidate];

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-14 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <BrainCircuit className="w-4 h-4" />
            <span>CORE ARCHITECTURAL IDENTITY • DECISION ENGINE</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            The Decision Intelligence Layer
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>DECISION INTELLIGENCE</span>
        </div>
      </div>

      {/* Grid: Left Fusion & Multi-Objective Matrix | Right Interactive Action Candidate Evaluator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 max-w-7xl mx-auto w-full items-center">
        
        {/* Left Column (6 cols): Multi-Model Fusion & 4-Pillar Objective */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 space-y-5"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Multi-Model Fusion & Constraints</span>
            <h3 className="text-2xl font-bold text-white leading-tight">
              Unifying 4 ML Models into 1 Safe Decision
            </h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Rather than relying on isolated predictions, the <strong className="text-purple-300">Decision Intelligence Layer</strong> combines outputs from XGBoost, Random Forest, Isolation Forest, and DQN into a unified decision matrix.
          </p>

          {/* 4 Multi-Objective Pillars */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold block">1. Energy Efficiency</span>
              <p className="text-slate-300 text-[11px]">Minimizes PUE ratio toward 1.22 target.</p>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-rose-400 uppercase font-bold block">2. Thermal SLA Safety</span>
              <p className="text-slate-300 text-[11px]">Zero rack breaches above 70°C threshold.</p>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-teal-400 uppercase font-bold block">3. Asset Lifespan</span>
              <p className="text-slate-300 text-[11px]">Prevents rapid HVAC fan & chiller thermal shock.</p>
            </div>

            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-purple-400 uppercase font-bold block">4. Carbon Reduction</span>
              <p className="text-slate-300 text-[11px]">Aligns energy draws with clean grid hours.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column (6 cols): Live Action Candidate Evaluator & Simulation Validation */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 bg-slate-900/95 backdrop-blur-md p-6 rounded-3xl border border-purple-500/30 shadow-2xl space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 text-purple-400 animate-spin" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Candidate Action Simulation Evaluator</span>
            </div>
            <span className="text-[10px] font-mono text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-900">
              SIMULATION VALIDATED
            </span>
          </div>

          {/* Active Candidate Evaluation Card */}
          <div className="space-y-3 font-mono text-xs">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Evaluating HVAC Action Candidate</span>
              <p className="text-white font-bold">{currentCand.action}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">PREDICTED EFFICENCY</span>
                <span className="text-sm font-bold text-emerald-400">{currentCand.pue}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">CONSTRAINT CHECK</span>
                <span className="text-[11px] font-bold text-slate-200">{currentCand.slaRisk}</span>
              </div>
            </div>

            <div className={`p-3 rounded-xl border font-bold text-center ${currentCand.statusColor}`}>
              {currentCand.status}
            </div>
          </div>

          {/* Candidate Selection Dots */}
          <div className="flex justify-center space-x-2 pt-1">
            {[0, 1, 2].map((idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveCandidate(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${activeCandidate === idx ? 'bg-purple-400 w-6' : 'bg-slate-700'}`}
              />
            ))}
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>DECISION INTELLIGENCE LAYER • MULTI-OBJECTIVE SIMULATION VALIDATION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
