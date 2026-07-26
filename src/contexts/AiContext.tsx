import React, { createContext, useContext, useState } from 'react';
import { AiContextState, AiMessage } from '../types';
import { aiService } from '../services/apiServices';

interface AiContextType {
  isAiPanelOpen: boolean;
  setIsAiPanelOpen: (open: boolean) => void;
  toggleAiPanel: () => void;
  aiContext: AiContextState;
  setAiContext: (context: AiContextState) => void;
  messages: AiMessage[];
  sendMessage: (text: string) => void;
  clearMessages: () => void;
  suggestedQuestions: string[];
  openAiPanelWithContext: (context: AiContextState, initialPrompt?: string) => void;
  unreadInsightCount: number;
  isThinking: boolean;
}

const defaultSuggestedQuestions = [
  "Why is energy usage increasing?",
  "Explain today's largest spike.",
  "Which rack is least efficient?",
  "Are there any thermal risks?",
  "Find current optimization opportunities.",
  "What is the predicted peak today?",
];

const initialMessages: AiMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: "Greetings. I am **Energy AI**, your operational intelligence assistant for Chennai DC-01. How can I assist with your power, thermal, or workload optimizations today?",
    timestamp: '14:50',
    context: { page: 'Overview' },
  },
];

const AiContext = createContext<AiContextType | undefined>(undefined);

export const AiProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAiPanelOpen, setIsAiPanelOpen] = useState<boolean>(false);
  const [aiContext, setAiContext] = useState<AiContextState>({ page: 'Overview' });
  const [messages, setMessages] = useState<AiMessage[]>(initialMessages);
  const [unreadInsightCount] = useState<number>(2);
  const [isThinking, setIsThinking] = useState<boolean>(false);

  const toggleAiPanel = () => {
    setIsAiPanelOpen(prev => !prev);
  };

  const openAiPanelWithContext = (context: AiContextState, initialPrompt?: string) => {
    setAiContext(context);
    setIsAiPanelOpen(true);
    if (initialPrompt) {
      sendMessage(initialPrompt, context);
    }
  };

  const clearMessages = () => {
    setMessages([
      {
        id: `msg-${Date.now()}`,
        sender: 'ai',
        text: `Conversation reset. Ready for queries regarding context **${aiContext.entityId || aiContext.page}**.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        context: aiContext,
      },
    ]);
  };

  const sendMessage = async (text: string, overrideContext?: AiContextState) => {
    const activeCtx = overrideContext || aiContext;
    const userMsg: AiMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      context: activeCtx,
    };

    setMessages(prev => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const response = await aiService.chatWithEnergyAi(text, activeCtx);
      
      const aiMsg: AiMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: response.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        context: activeCtx,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI chat error:", error);
      const errorMsg: AiMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: "I'm sorry, I encountered an error connecting to the intelligence engine.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        context: activeCtx,
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <AiContext.Provider
      value={{
        isAiPanelOpen,
        setIsAiPanelOpen,
        toggleAiPanel,
        aiContext,
        setAiContext,
        messages,
        sendMessage,
        clearMessages,
        suggestedQuestions: defaultSuggestedQuestions,
        openAiPanelWithContext,
        unreadInsightCount,
        isThinking,
      }}
    >
      {children}
    </AiContext.Provider>
  );
};

export const useAi = () => {
  const context = useContext(AiContext);
  if (!context) throw new Error('useAi must be used within an AiProvider');
  return context;
};
