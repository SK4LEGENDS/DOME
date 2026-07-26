import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, LineChart, ShieldAlert, Thermometer, Cpu, Sparkles } from 'lucide-react';

export const MlOverviewSlide: React.FC = () => {
  const models = [
    {
      id: "mdl-xgb-01",
      name: "XGBoost Energy Forecaster",
      type: "Supervised Regression",
      badgeColor: "bg-emerald-950 text-emerald-400 border-emerald-800",
      iconColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      icon: LineChart,
      description: "Gradient boosted decision trees predicting facility total power (kW) and PUE efficiency metrics 24 hours ahead.",
      whyChosen: "Sub-5ms inference latency, superior tabular time-series accuracy without GPU overhead."
    },
    {
      id: "mdl-rf-02",
      name: "Random Forest Thermal Predictor",
      type: "Ensemble Spatial Regression",
      badgeColor: "bg-blue-950 text-blue-400 border-blue-800",
      iconColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      icon: Thermometer,
      description: "Multi-output ensemble mapping server load & ambient air intake to forecast individual rack °C thermal runaway.",
      whyChosen: "Robust to noisy sensor data and effectively models non-linear thermodynamic interactions."
    },
    {
      id: "mdl-if-03",
      name: "Isolation Forest Anomaly Detector",
      type: "Unsupervised Outlier Scoring",
      badgeColor: "bg-teal-950 text-teal-400 border-teal-800",
      iconColor: "text-teal-400 bg-teal-500/10 border-teal-500/20",
      icon: ShieldAlert,
      description: "Partition tree engine continuously scanning 500ms sensor streams for voltage spikes & fan failures.",
      whyChosen: "Requires zero labeled historical failure data to isolate multi-dimensional sensor anomalies."
    },
    {
      id: "mdl-dqn-04",
      name: "Deep Q-Network (DQN) Optimizer",
      type: "Reinforcement Learning",
      badgeColor: "bg-purple-950 text-purple-400 border-purple-800",
      iconColor: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      icon: Cpu,
      description: "Deep Q-learning agent optimizing CRAC fan speeds & chiller setpoints to minimize PUE under SLA constraints.",
      whyChosen: "Learns optimal control policies via continuous reward feedback without manual rule thresholds."
    }
  ];

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-14 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <BrainCircuit className="w-4 h-4" />
            <span>MACHINE LEARNING SUITE • 4 DEPLOYED MODELS</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Model Taxonomy & Selection Strategy
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 04 / 07</span>
        </div>
      </div>

      {/* Main 2x2 Model Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-auto z-10 max-w-6xl mx-auto w-full">
        {models.map((m, idx) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (idx + 1) }}
            className="bg-slate-900/90 backdrop-blur-md p-6 rounded-2xl border border-slate-800 space-y-3 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2.5 rounded-xl border ${m.iconColor}`}>
                  <m.icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block font-semibold">{m.id}</span>
                  <h3 className="text-base font-bold text-white leading-tight">{m.name}</h3>
                </div>
              </div>
              <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${m.badgeColor}`}>
                {m.type}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {m.description}
            </p>

            <div className="pt-2 border-t border-slate-800/80 flex items-start space-x-2 text-[11px] text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span><strong className="text-slate-200">Selection Rationale:</strong> {m.whyChosen}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>DEPLOYED ML ARCHITECTURE: 4 SPECIALIZED AI ENGINES</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
