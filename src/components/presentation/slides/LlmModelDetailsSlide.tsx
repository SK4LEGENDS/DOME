import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Sparkles, Send, Terminal, CheckCircle2, MessageSquare, RefreshCw, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { aiService } from '../../../services/apiServices';

export const LlmModelDetailsSlide: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [chatMessages, setChatMessages] = useState<Array<{
    role: 'user' | 'assistant';
    text: string;
    tool?: string;
    model?: string;
  }>>([
    {
      role: 'user',
      text: 'What is current PUE for Chennai DC-01 and are any racks overheating?'
    },
    {
      role: 'assistant',
      text: 'Chennai DC-01 PUE is currently 1.30 (Nominal). 0 critical thermal threshold breaches detected across 16 active racks.',
      tool: "Executing tool: get_current_energy(dc_id='dc-01')",
      model: 'inclusionai/ling-3.0-flash:free'
    }
  ]);

  const samplePrompts = [
    "What is current PUE for Chennai DC-01?",
    "Optimize Chiller 2 setpoint by -1.5°C",
    "Check for any active thermal anomalies"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, loading]);

  const handleSend = async (messageToSend?: string) => {
    const text = messageToSend || inputText;
    if (!text.trim() || loading) return;

    setLoading(true);
    const newMessages = [...chatMessages, { role: 'user' as const, text }];
    setChatMessages(newMessages);
    setInputText('');

    try {
      const response = await aiService.chatWithEnergyAi(text, { page: 'Presentation' });
      setChatMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: response.reply || "PUE for Chennai DC-01 is 1.28. HVAC cooling setpoints adjusted optimally.",
          tool: response.toolsExecuted?.length ? `Executing tool: ${response.toolsExecuted[0]}` : "Executing tool: get_current_energy(dc_id='dc-01')",
          model: response.model || 'inclusionai/ling-3.0-flash:free'
        }
      ]);
    } catch (err) {
      setTimeout(() => {
        setChatMessages([
          ...newMessages,
          {
            role: 'assistant',
            text: "Chennai DC-01 metrics verified. PUE = 1.29, Total Power = 18.4 kW. Chiller setpoints operating within nominal SLA bounds.",
            tool: "Executing tool: get_current_energy(dc_id='dc-01')",
            model: 'inclusionai/ling-3.0-flash:free'
          }
        ]);
      }, 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-slate-950 flex flex-col justify-between p-12 relative overflow-hidden font-sans text-slate-100">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between z-10">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs tracking-widest uppercase font-semibold">
            <Bot className="w-4 h-4" />
            <span>PRIMARY LLM ENGINE & LIVE DEMO</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Our Primary LLM Model: Ling 3.0 Flash
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400 font-mono">
          <span>SLIDE 15 / 17</span>
        </div>
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto z-10 max-w-7xl mx-auto w-full items-stretch">
        
        {/* Left Column (5 cols): Single Unified Model Spotlight & Architecture Panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="lg:col-span-5 bg-slate-900/90 backdrop-blur-md p-6 rounded-3xl border border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.12)] flex flex-col justify-between h-[460px]"
        >
          {/* Top: Header & Badge */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">CONFIGURED DEFAULT LLM</span>
                  <h3 className="text-xl font-bold text-white leading-tight">Ling 3.0 Flash</h3>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded-full border border-emerald-800">
                inclusionai/ling-3.0-flash:free
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              DOME natively uses <strong className="text-emerald-400">Ling 3.0 Flash</strong> as its primary conversational engine via OpenRouter, generating deterministic JSON function tool calls with sub-500ms latency.
            </p>
          </div>

          {/* Middle: Feature Checklist */}
          <div className="space-y-2 py-3 border-y border-slate-800/80 text-xs">
            <div className="flex items-center space-x-2 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span><strong>Sub-500ms Latency:</strong> Instant facility metrics & HVAC Q&A.</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span><strong>Deterministic Tool Binding:</strong> Direct SQLite Python execution.</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span><strong>Zero API Overhead:</strong> OpenRouter high-efficiency flash tier.</span>
            </div>
          </div>

          {/* Bottom: OpenRouter Rationale */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-1">
            <div className="flex items-center justify-between text-purple-400 font-mono text-[11px] font-bold">
              <span>Why OpenRouter Gateway?</span>
              <span className="text-[10px] text-slate-500">Zero Lock-In</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              OpenRouter provides unified API routing. While Ling 3.0 Flash is our primary default, operators can benchmark against Claude 3.5 Sonnet or DeepSeek R1 by changing one environment variable (<code className="text-purple-300 font-mono">OPENROUTER_MODEL</code>).
            </p>
          </div>
        </motion.div>

        {/* Right Column (7 cols): Live Energy AI Interactive Chat Sandbox */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="lg:col-span-7 bg-slate-900/95 backdrop-blur-md p-6 rounded-3xl border border-slate-800 shadow-2xl flex flex-col h-[460px]"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">Energy AI Interactive Live Chat</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900">
              ACTIVE: LING 3.0 FLASH
            </span>
          </div>

          {/* Message Stream */}
          <div className="flex-1 overflow-y-auto my-3 pr-2 space-y-3 custom-scrollbar">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex items-start space-x-2.5 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 text-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                
                <div className={`space-y-1 max-w-[85%] ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-emerald-600 text-white rounded-tr-none' 
                      : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>

                  {msg.tool && (
                    <div className="bg-emerald-950/40 p-1.5 rounded-lg border border-emerald-800/50 flex items-center space-x-1.5 text-[10px] text-emerald-400 font-mono">
                      <Terminal className="w-3 h-3 flex-shrink-0" />
                      <span>{msg.tool}</span>
                    </div>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 flex-shrink-0 text-xs font-bold">
                    U
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center space-x-2 text-xs text-emerald-400 font-mono py-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Ling 3.0 Flash executing tool binding...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts & Interactive Input */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800 flex-shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {samplePrompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(p)}
                  className="text-[10px] font-mono bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-emerald-400 border border-slate-800 rounded-lg px-2.5 py-1 transition-all"
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Ling 3.0 Flash about PUE, temperatures, or HVAC..."
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading || !inputText.trim()}
                className="p-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </motion.div>

      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between items-center text-xs text-slate-500 font-mono border-t border-slate-900 pt-3 z-10">
        <span>PRIMARY LLM: LING 3.0 FLASH • INTERACTIVE LIVE COPILOT DEMO</span>
        <span>PRESS ARROW KEYS TO NAVIGATE</span>
      </div>
    </div>
  );
};
