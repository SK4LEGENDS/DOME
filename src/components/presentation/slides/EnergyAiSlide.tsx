import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, ShieldCheck, Terminal, Cpu, CheckCircle2, Code2 } from 'lucide-react';

export const EnergyAiSlide: React.FC = () => {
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
            <span>ENERGY AI COPILOT & LLM ARCHITECTURE</span>
          </div>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            OpenRouter Unified LLM Gateway & Tool Binding
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 14 / 17</span>
        </div>
      </div>

      {/* Main Content: Left Why OpenRouter, Right JSON Tool Binding Code Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-auto z-10 w-full max-w-7xl mx-auto items-center">
        
        {/* Left Side: Why We Preferred OpenRouter & Tool Calling */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-2">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-semibold">Generative Operations AI</span>
            <h3 className="text-3xl font-extrabold text-white leading-tight">
              Why We Preferred OpenRouter LLM Routing
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>1. Zero Vendor Lock-In Gateway</span>
              </div>
              <p className="text-slate-300 leading-relaxed pl-6">
                OpenRouter provides unified API routing to Ling 3.0 Flash, Claude 3.5, and Llama 3.3. DOME dynamically routes requests based on cost, latency, or provider uptime without backend code modifications.
              </p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <div className="flex items-center space-x-2 text-purple-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>2. Deterministic Function Tool Binding</span>
              </div>
              <p className="text-slate-300 leading-relaxed pl-6">
                The LLM never guesses data center parameters. We bind native Python functions (<code className="text-emerald-400 font-mono">get_current_energy</code>, <code className="text-emerald-400 font-mono">optimize_chiller_setpoint</code>) as schema tools. The model generates JSON calls executed directly against SQLite.
              </p>
            </div>

            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
              <div className="flex items-center space-x-2 text-teal-400 font-bold text-sm">
                <Cpu className="w-4 h-4 flex-shrink-0" />
                <span>3. Real-Time Autonomous Remediation</span>
              </div>
              <p className="text-slate-300 leading-relaxed pl-6">
                Operators issue natural language commands (*"Optimize cooling for Zone 2"*). The AI Copilot computes thermodynamic impact and safely adjusts setpoints automatically.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Technical JSON Tool Binding & Code Schema Inspector */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-6 bg-slate-900/95 backdrop-blur-md p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Deterministic Tool Schema Binding</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
              PYTHON FASTAPI & OPENROUTER
            </span>
          </div>

          <div className="space-y-3 font-mono text-[11px]">
            {/* JSON Schema Definition */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-purple-400 font-bold text-[10px] uppercase tracking-wider">
                <span>1. Tool JSON Schema (Injected into Prompt)</span>
                <span>OpenAI / Anthropic Format</span>
              </div>
              <pre className="text-slate-300 overflow-x-auto text-[10.5px] leading-relaxed pt-1">
{`{
  "name": "optimize_chiller_setpoint",
  "description": "Adjusts HVAC chiller temperature setpoint °C",
  "parameters": {
    "type": "object",
    "properties": {
      "chiller_id": { "type": "string", "example": "chiller-02" },
      "delta_temp": { "type": "number", "example": -1.5 }
    },
    "required": ["chiller_id", "delta_temp"]
  }
}`}
              </pre>
            </div>

            {/* Python Backend Execution Handler */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-emerald-400 font-bold text-[10px] uppercase tracking-wider">
                <span>2. FastAPI Python Execution Handler</span>
                <span>Direct SQLite Execution</span>
              </div>
              <pre className="text-emerald-300 overflow-x-auto text-[10.5px] leading-relaxed pt-1">
{`@tool
async def optimize_chiller_setpoint(chiller_id: str, delta_temp: float):
    # Executes thermodynamic model & updates HVAC DB
    result = await db.chillers.update(chiller_id, delta_temp)
    return {"status": "SUCCESS", "new_pue": 1.25, "saved_kwh": 42.5}`}
              </pre>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-4 z-10">
        <span>ENERGY AI ENGINE • DETERMINISTIC FUNCTION BINDING ARCHITECTURE</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
