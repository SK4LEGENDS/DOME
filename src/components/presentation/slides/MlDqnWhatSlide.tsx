import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, Zap, ShieldCheck, Activity } from 'lucide-react';

export const MlDqnWhatSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Cpu className="w-4 h-4" />
            <span>MODEL 04 OF 04 • ALGORITHM OVERVIEW</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Deep Q-Network Cooling Optimizer (mdl-dqn-04)
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 12 / 17</span>
        </div>
      </div>

      {/* Grid: Left Core Concept, Right Selection Rationale */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: What is DQN Optimizer */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <Cpu className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-purple-950 text-purple-300 rounded-full border border-purple-800">
              REINFORCEMENT LEARNING
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">What is Deep Q-Network (DQN) Optimizer?</h3>
            <p className="text-xs text-purple-400 font-mono">Deep Reinforcement Learning for Closed-Loop Thermal Control</p>
          </div>

          <p className="text-slate-300 text-sm leading-relaxed font-normal">
            Deep Q-Network (DQN) combines deep neural networks with Q-learning. In DOME, the DQN policy is <strong>trained strictly within the Digital Twin simulation environment</strong> (never directly on live hardware), observing thermal state S, selecting cooling action A, and maximizing reward R = -PUE - Penalty(Thermal_SLA).
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CONTROL TARGET</span>
              <span className="text-sm font-bold text-purple-400 font-mono">CRAC Fans & Chiller °C</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">REWARD FUNCTION</span>
              <span className="text-sm font-bold text-white font-mono">Minimizing PUE Ratio</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Why DQN & Selection Rationale */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Selection Rationale</span>
            <h3 className="text-2xl font-bold text-white">Why Reinforcement Learning vs Static Rules?</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Adapts to Dynamic Workload Shifts</strong>
                <p className="text-xs text-slate-400 mt-0.5">Unlike static threshold rules, the RL agent adapts cooling dynamically as AI training jobs spin up and down.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Continuous Policy Reward Optimization</strong>
                <p className="text-xs text-slate-400 mt-0.5">Discovers optimal micro-adjustments in chiller temperatures that human operators would never manually calculate.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Guaranteed SLA Safety Constraints</strong>
                <p className="text-xs text-slate-400 mt-0.5">Incorporate heavy negative reward penalties if any rack approaches 70°C, guaranteeing zero hardware risk.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 04: DEEP Q-NETWORK OPTIMIZER • ALGORITHM & SELECTION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
