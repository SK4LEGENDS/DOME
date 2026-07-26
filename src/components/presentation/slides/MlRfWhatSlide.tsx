import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, CheckCircle2, Cpu, Flame, Layers } from 'lucide-react';

export const MlRfWhatSlide: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-16 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Thermometer className="w-4 h-4" />
            <span>MODEL 02 OF 04 • ALGORITHM OVERVIEW</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Random Forest Thermal Predictor (mdl-rf-02)
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 08 / 17</span>
        </div>
      </div>

      {/* Grid: Left Core Concept, Right Selection Rationale */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: What is Random Forest Thermal Predictor */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 bg-slate-900/90 backdrop-blur-md p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Thermometer className="w-8 h-8" />
            </div>
            <span className="text-xs font-mono px-3 py-1 bg-blue-950 text-blue-300 rounded-full border border-blue-800">
              ENSEMBLE SPATIAL REGRESSION
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">What is Random Forest Thermal Predictor?</h3>
            <p className="text-xs text-blue-400 font-mono">Multi-Output Decision Tree Ensemble for Thermodynamic Extrapolation</p>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            Random Forest Thermal Predictor is a multi-output ensemble regression model that maps rack-level CPU utilization, server fan speeds, and cooling unit airflow to predict individual rack temperatures (°C) across the physical data center floor.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">PREDICTION TARGET</span>
              <span className="text-sm font-bold text-blue-400 font-mono">Rack (°C) & Hotspot Excursions</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">ACCURACY SCORE</span>
              <span className="text-sm font-bold text-white font-mono">99.4% R² Rating</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Why Random Forest & Selection Rationale */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest font-semibold">Selection Rationale</span>
            <h3 className="text-2xl font-bold text-white">Why Random Forest for Spatial Thermodynamics?</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Handles Multi-Output Parallel Predictions</strong>
                <p className="text-xs text-slate-400 mt-0.5">Simultaneously predicts temperatures for all 40 rack zones in a single forward pass without training 40 separate models.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Immunity to Sensor Noise & Drops</strong>
                <p className="text-xs text-slate-400 mt-0.5">Bootstrap aggregating (bagging) averages out individual sensor glitches or missing telemetry readings seamlessly.</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white text-sm block">Captures Complex Airflow Recirculation</strong>
                <p className="text-xs text-slate-400 mt-0.5">Effectively models hot-aisle/cold-aisle thermal mixing patterns without requiring expensive CFD simulations.</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>MODEL 02: RANDOM FOREST THERMAL PREDICTOR • ALGORITHM & SELECTION</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
