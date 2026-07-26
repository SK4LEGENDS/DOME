import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, RefreshCw, Zap, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export const MlDqnHowSlide: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const rlSimulations = [
    {
      state: "State S_t: IT Load 82%, Ambient 31°C, Hotspot R14 64.2°C",
      action: "Action A_t: Increase CRAC-02 Fan Speed +15% & Setpoint -1.0°C",
      reward: "Reward R_t: +0.92 (Thermal normalized, PUE optimized 1.34 → 1.28)"
    },
    {
      state: "State S_t: IT Load 45% (Off-Peak), Ambient 24°C, Max Temp 48.0°C",
      action: "Action A_t: Reduce Chiller Power -20% (Eco Mode Active)",
      reward: "Reward R_t: +1.45 (Max PUE Efficiency achieved: 1.18)"
    },
    {
      state: "State S_t: IT Load 94% (AI Training Surge), Hotspot R17 68.9°C",
      action: "Action A_t: Pre-Emptive Thermal Shift: Reroute Workloads to Zone 3",
      reward: "Reward R_t: +2.10 (SLA Thermal Breach Prevented successfully)"
    }
  ];

  const currentRL = rlSimulations[step];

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
            <span>MODEL 04 OF 04 • SYSTEM IMPLEMENTATION</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            DQN in DOME: Closed-Loop Control Policy
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 13 / 17</span>
        </div>
      </div>

      {/* Grid: Left Execution Pipeline, Right Live RL Loop Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: RL Cycle Routine */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Autonomous Feedback Loop</span>
            <h3 className="text-2xl font-bold text-white">How DQN Operates in DOME</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-purple-400 font-mono font-bold">
                <span>1. State Observation (S_t)</span>
                <span className="text-[10px] text-slate-500 font-normal">Sensors</span>
              </div>
              <p className="text-slate-300">Samples current facility state vector: IT workload %, rack temperatures, fan speeds, outdoor ambient air.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-teal-400 font-mono font-bold">
                <span>2. Policy Action Selection (A_t)</span>
                <span className="text-[10px] text-slate-500 font-normal">Deep Q-Net</span>
              </div>
              <p className="text-slate-300">Neural network selects optimal discrete action: adjust chiller setpoint °C or throttle CRAC fan RPM.</p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-mono font-bold">
                <span>3. Reward Evaluation (R_t)</span>
                <span className="text-[10px] text-slate-500 font-normal">Optimization</span>
              </div>
              <p className="text-slate-300">Calculates reward based on PUE reduction while enforcing zero SLA thermal threshold violations.</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Live Reinforcement Learning Simulation Loop */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7 bg-slate-900/90 backdrop-blur-md p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <RefreshCw className="w-4 h-4 text-purple-400 animate-spin" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Live DQN Policy Loop Simulation</span>
            </div>
            <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-2 py-0.5 rounded border border-purple-900">
              mdl-dqn-04 ACTIVE
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-4 min-h-[240px] flex flex-col justify-center font-mono text-xs"
            >
              {/* State Vector */}
              <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-widest block font-bold">1. Current Environment State</span>
                <p className="text-slate-200 font-bold">{currentRL.state}</p>
              </div>

              {/* Action Selected */}
              <div className="bg-purple-950/40 p-3.5 rounded-xl border border-purple-800/60 space-y-1">
                <span className="text-[10px] text-purple-400 uppercase tracking-widest block font-bold">2. Selected Control Action</span>
                <p className="text-purple-200 font-bold flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>{currentRL.action}</span>
                </p>
              </div>

              {/* Reward Outcome */}
              <div className="bg-emerald-950/40 p-3.5 rounded-xl border border-emerald-800/60 space-y-1">
                <span className="text-[10px] text-emerald-400 uppercase tracking-widest block font-bold">3. Q-Learning Reward Result</span>
                <p className="text-emerald-200 font-bold flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{currentRL.reward}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicator dots */}
          <div className="flex justify-center space-x-2 pt-2">
            {[0, 1, 2].map((idx) => (
              <button 
                key={idx} 
                onClick={() => setStep(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${step === idx ? 'bg-purple-400 w-6' : 'bg-slate-700'}`}
              />
            ))}
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 04: DEEP Q-NETWORK OPTIMIZER • DOME IMPLEMENTATION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
