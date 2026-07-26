import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Award, Zap, ShieldCheck, Rocket, Sparkles } from 'lucide-react';

export const SummarySlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Award className="w-4 h-4" />
            <span>EXECUTIVE SUMMARY & BUSINESS IMPACT</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Why DOME is Ready for Deployment
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 17 / 17</span>
        </div>
      </div>

      {/* Content: 3 Impact Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-auto z-10 w-full max-w-6xl mx-auto">
        
        {/* Impact 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Measurable ROI</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Achieves up to 30% reduction in cooling energy costs through AI-driven chiller optimization and workload distribution.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800/80 font-mono text-xs text-emerald-400 flex items-center justify-between">
            <span>PUE IMPACT</span>
            <span className="font-bold text-base">1.45 → 1.22</span>
          </div>
        </motion.div>

        {/* Impact 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 w-fit">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Zero Outage SLA</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              24-hour predictive thermal modeling catches hotspots before SLA breaches occur, completely preventing thermal throttling.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800/80 font-mono text-xs text-teal-400 flex items-center justify-between">
            <span>PREDICTABILITY</span>
            <span className="font-bold text-base">24H AHEAD</span>
          </div>
        </motion.div>

        {/* Impact 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Autonomous Ops</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Generative AI copilot handles natural language diagnostics and tool executions, reducing operational MTTR by 80%.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-800/80 font-mono text-xs text-emerald-400 flex items-center justify-between">
            <span>MTTR REDUCTION</span>
            <span className="font-bold text-base">80% FASTER</span>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>DOME • DATA-CENTER OPTIMIZATION & MONITORING ENGINE</span>
        <span className="flex items-center space-x-1 text-emerald-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>THANK YOU</span>
        </span>
      </div>
    </div>
  );
};
