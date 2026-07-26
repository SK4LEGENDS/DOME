import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Trash2, 
  Sparkles, 
  Layers, 
  Zap 
} from 'lucide-react';
import { useAi } from '../../contexts/AiContext';

export const EnergyAiPanel: React.FC = () => {
  const { 
    isAiPanelOpen, 
    setIsAiPanelOpen, 
    aiContext, 
    messages, 
    sendMessage, 
    clearMessages, 
    suggestedQuestions,
    unreadInsightCount,
    isThinking
  } = useAi();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAiPanelOpen) {
      scrollToBottom();
    }
  }, [messages, isAiPanelOpen]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handlePromptClick = (question: string) => {
    sendMessage(question);
  };

  return (
    <>
      {/* Floating Collapsed Trigger Button */}
      {!isAiPanelOpen && (
        <div className="fixed right-0 top-24 z-40 transition-all duration-300">
          <button
            onClick={() => setIsAiPanelOpen(true)}
            className="bg-white dark:bg-slate-900 border-l border-t border-b border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-white px-3 py-4 rounded-l-xl shadow-2xl flex flex-col items-center space-y-2 group transition-all duration-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            title="Open Energy AI Assistant"
          >
            <div className="relative">
              <Bot className="w-5 h-5 group-hover:scale-110 transition-transform text-emerald-500" />
              {unreadInsightCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              )}
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300 [writing-mode:vertical-lr] rotate-180">
              Energy AI
            </span>
          </button>
        </div>
      )}

      {/* Smoothly Animated Panel Container */}
      <div
        className={`h-full transition-all duration-300 ease-in-out flex shrink-0 z-30 ${
          isAiPanelOpen
            ? 'w-full lg:w-96 opacity-100 translate-x-0'
            : 'w-0 opacity-0 translate-x-4 pointer-events-none'
        }`}
      >
        <aside className="w-full lg:w-96 h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 flex flex-col shadow-2xl select-none overflow-hidden shrink-0">
          {/* Panel Header */}
          <div className="p-4 bg-slate-50 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-xs font-bold text-slate-900 dark:text-white tracking-wide uppercase">Energy AI Assistant</h2>
                <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">LLM-Powered Data Center Intelligence</div>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={clearMessages}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                title="Clear Conversation"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsAiPanelOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                title="Close Panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Entity Context Indicator */}
          <div className="px-4 py-2 bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shrink-0">
            <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
              <Layers className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[11px] font-semibold">Active Context:</span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 font-mono text-[10px]">
                {aiContext.entityType ? `${aiContext.entityType} ${aiContext.entityId}` : aiContext.page}
              </span>
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Context-Aware</span>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-400">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">{msg.sender === 'user' ? 'You' : 'Energy AI'}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>
                <div
                  className={`p-3 rounded-xl leading-relaxed max-w-[90%] whitespace-pre-wrap ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-br-none shadow-md font-medium'
                      : 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/60 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isThinking && (
              <div className="flex flex-col items-start">
                <div className="flex items-center space-x-1.5 mb-1 text-[10px] text-slate-400">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">Energy AI</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700/60 rounded-bl-none">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions Chips */}
          <div className="p-3 bg-slate-50 dark:bg-slate-850/50 border-t border-slate-200 dark:border-slate-800/80 space-y-2 shrink-0">
            <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              <Zap className="w-3 h-3 text-amber-500" />
              <span>Suggested Queries</span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePromptClick(q)}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-emerald-100 dark:hover:bg-emerald-950 hover:text-emerald-700 dark:hover:text-emerald-300 border border-slate-300 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 transition-colors text-left truncate max-w-full"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Bar */}
          <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center space-x-2 shrink-0">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask AI about ${aiContext.entityId || aiContext.page}...`}
              className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      </div>
    </>
  );
};
