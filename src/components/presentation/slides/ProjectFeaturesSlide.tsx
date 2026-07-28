import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, Award, Target, Activity, CheckCircle2 } from 'lucide-react';

export const ProjectFeaturesSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-14 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>VALUE PROPOSITION & CAPABILITIES</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Key Features, Uses & Strategic Advantages
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>FEATURES & USES</span>
        </div>
      </div>

      {/* Grid: 2 Columns (Uses & Applications | Strategic Advantages) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-auto z-10 max-w-6xl mx-auto w-full">
        
        {/* Left Box: Practical Uses & Applications */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="bg-slate-900/90 backdrop-blur-md p-7 rounded-3xl border border-slate-800 space-y-5 shadow-2xl"
        >
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Practical Uses & Applications</h3>
              <p className="text-xs text-emerald-400 font-mono">Operations Management</p>
            </div>
          </div>

          <div className="space-y-3.5 text-xs text-slate-300">
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Real-Time Facility Monitoring</strong>
                <p className="text-slate-400">Sub-second tracking of PUE, cooling power, IT load, and 2D thermal heatmaps.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Predictive Maintenance & Excursion Alerts</strong>
                <p className="text-slate-400">24-hour advance forecasting of thermal hotspots before SLA thresholds are breached.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Autonomous HVAC & Chiller Control</strong>
                <p className="text-slate-400">Closed-loop RL optimization adjusting CRAC fan speeds dynamically to reduce energy overhead.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Natural Language Copilot Troubleshooting</strong>
                <p className="text-slate-400">Generative AI assistant executing backend tools for instantaneous facility diagnostics.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Box: Strategic Advantages & ROI */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="bg-slate-900/90 backdrop-blur-md p-7 rounded-3xl border border-slate-800 space-y-5 shadow-2xl"
        >
          <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
            <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Strategic Enterprise Advantages</h3>
              <p className="text-xs text-teal-400 font-mono">Business Impact & ROI</p>
            </div>
          </div>

          <div className="space-y-3.5 text-xs text-slate-300">
            <div className="flex items-start space-x-3">
              <Zap className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Multi-Objective Decision Optimization</strong>
                <p className="text-slate-400">Balances PUE reduction (1.45 → 1.22) with zero SLA thermal risk, asset lifespan preservation, and carbon reduction.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <ShieldCheck className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Zero Thermal SLA Outages</strong>
                <p className="text-slate-400">Pre-emptive workload shifting & chiller boosts eliminate server thermal throttling completely.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Target className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">80% MTTR Reduction for Operators</strong>
                <p className="text-slate-400">Instant AI root-cause analysis replaces manual log inspection during incident response.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Sparkles className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Zero Vendor Lock-In Architecture</strong>
                <p className="text-slate-400">OpenRouter gateway allows effortless switching between Claude, DeepSeek, and Llama models.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>DOME ENTERPRISE SYSTEM CAPABILITIES & ADVANTAGES</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
