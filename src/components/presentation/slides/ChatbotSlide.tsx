import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, MessageSquare } from 'lucide-react';

export const ChatbotSlide: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-bold text-white flex items-center justify-center space-x-4">
          <Bot className="w-12 h-12 text-emerald-400" />
          <span>Generative AI Copilot</span>
        </h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Context-aware AI assistance powered by OpenRouter. The AI has direct access to live telemetry and optimization tools.
        </p>
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6"
      >
        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none text-slate-200">
            What is the current PUE and power usage for Chennai DC-01? Are there any thermal risks?
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-10 h-10 rounded-full bg-emerald-900/50 flex items-center justify-center text-emerald-400 border border-emerald-800 flex-shrink-0">
            <Bot className="w-5 h-5" />
          </div>
          <div className="bg-emerald-950/30 border border-emerald-900/50 p-4 rounded-2xl rounded-tl-none text-emerald-50 w-full space-y-4">
            <p>
              I have retrieved the live metrics for <strong>Chennai DC-01</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-emerald-200/80">
              <li><strong>PUE:</strong> 1.30</li>
              <li><strong>Total Power:</strong> 679.7 kW</li>
              <li><strong>Thermal State:</strong> Nominal. The hottest rack is R14 at 61.2°C, well below the 70°C SLA threshold.</li>
            </ul>
            <div className="flex items-center space-x-2 text-xs text-emerald-500/80 pt-2 border-t border-emerald-900/50">
              <Sparkles className="w-3 h-3" />
              <span>Response generated via OpenRouter (Tool execution: get_current_energy)</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
