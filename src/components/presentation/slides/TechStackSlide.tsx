import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Code2, Server, BrainCircuit, Database } from 'lucide-react';

export const TechStackSlide: React.FC = () => {
  const stackCategories = [
    {
      title: "Frontend Application",
      icon: Code2,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      items: [
        { name: "React 18 + Vite", desc: "Ultra-fast HMR build & component framework" },
        { name: "TypeScript", desc: "Strict type safety across API contracts" },
        { name: "Tailwind CSS & Recharts", desc: "Custom dark-mode design system & SVG charts" },
        { name: "Framer Motion", desc: "Fluid UI physics & slide transitions" }
      ]
    },
    {
      title: "Backend Core & API",
      icon: Server,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      items: [
        { name: "FastAPI (Python 3.11)", desc: "Async ASGI web framework with OpenAPI specs" },
        { name: "Asynchronous WebSockets", desc: "500ms real-time sensor telemetry broadcasting" },
        { name: "SQLite WAL Mode", desc: "High-concurrency time-series sensor storage" },
        { name: "SQLAlchemy & Pydantic V2", desc: "ORM entities & schema validation" }
      ]
    },
    {
      title: "Machine Learning Suite",
      icon: BrainCircuit,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20",
      items: [
        { name: "XGBoost Regressor", desc: "24-hour power & PUE trajectory forecasting" },
        { name: "Random Forest", desc: "Spatial rack thermal dynamics modeling" },
        { name: "Isolation Forest", desc: "Unsupervised 500ms anomaly outlier scoring" },
        { name: "Deep Q-Network (PyTorch)", desc: "Reinforcement learning chiller control policy" }
      ]
    },
    {
      title: "AI Gateway & Infrastructure",
      icon: Database,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      items: [
        { name: "OpenRouter Unified API", desc: "Gateway to Claude 3.5, DeepSeek & Llama 3.3" },
        { name: "Deterministic Tool Binding", desc: "JSON schema function calling to Python APIs" },
        { name: "Server-Sent Events (SSE)", desc: "Streaming LLM responses to frontend UI" },
        { name: "Docker & Uvicorn", desc: "Production containerization & ASGI server" }
      ]
    }
  ];

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-14 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-blue-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Layers className="w-4 h-4" />
            <span>ENTERPRISE ARCHITECTURE</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Complete Technology Stack Breakdown
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>TECH STACK</span>
        </div>
      </div>

      {/* Main 4-Column Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-auto z-10 max-w-7xl mx-auto w-full">
        {stackCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * (idx + 1) }}
            className="bg-slate-900/90 backdrop-blur-md p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xl"
          >
            <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-800">
              <div className={`p-2 rounded-lg border ${cat.color}`}>
                <cat.icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-white leading-tight">{cat.title}</h3>
            </div>

            <div className="space-y-3 font-sans">
              {cat.items.map((item, itemIdx) => (
                <div key={itemIdx} className="space-y-0.5">
                  <strong className="text-xs text-white block font-semibold">{item.name}</strong>
                  <p className="text-[11px] text-slate-400 leading-snug">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>FULL-STACK ARCHITECTURE: REACT + FASTAPI + ML + OPENROUTER</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
