import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, CheckCircle2, Cpu, Zap, Activity } from 'lucide-react';

export const MlXgbWhatSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <LineChart className="w-4 h-4" />
            <span>MODEL 01 OF 04 • ALGORITHM OVERVIEW</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            XGBoost Energy Forecaster (mdl-xgb-01)
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 06 / 17</span>
        </div>
      </div>

      {/* Grid: Left Core Concept, Right Selection Rationale */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: What is XGBoost */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <LineChart className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-emerald-950 text-emerald-300 rounded-full border border-emerald-800">
              SUPERVISED REGRESSION
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">What is XGBoost Energy Forecaster?</h3>
            <p className="text-xs text-emerald-400 font-mono">eXtreme Gradient Boosting for Time-Series Extrapolation</p>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            XGBoost is an optimized gradient boosting decision tree library designed for high efficiency and speed. In DOME, it serves as the primary time-series regression model to forecast facility power demand (kW) and Power Usage Effectiveness (PUE) over a 24-hour horizon.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">TARGET VARIABLE</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">Total Power & PUE Ratio</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">TRAINING SAMPLES</span>
              <span className="text-sm font-bold text-white font-mono">2.4M Historical Ticks</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Why XGBoost & Selection Rationale */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">Selection Rationale</span>
            <h3 className="text-2xl font-bold text-white">Why XGBoost vs. Deep Learning (LSTM/RNN)?</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Sub-5ms Inference Latency</strong>
                <p className="text-xs text-slate-400 mt-0.5">Executes predictions instantaneously on incoming WebSocket ticks without requiring GPU clusters.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Superior Tabular Time-Series Accuracy</strong>
                <p className="text-xs text-slate-400 mt-0.5">Outperforms deep recurrent networks on structured sensor datasets with engineered lag features.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Feature Importance Explainability</strong>
                <p className="text-xs text-slate-400 mt-0.5">Allows data center engineers to inspect exact Gain scores to understand which sensor drives energy shifts.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 01: XGBOOST REGRESSOR • ALGORITHM & SELECTION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
