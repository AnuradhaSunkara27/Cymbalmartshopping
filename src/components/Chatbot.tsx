import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Zap,
  TrendingDown,
  HelpCircle,
  PlusCircle,
  CheckCircle,
  Minimize2,
  Maximize2
} from 'lucide-react';

const SUGGESTED_PROMPTS = [
  "📉 Make this cheaper",
  "➕ Add 10 more plates",
  "💡 What am I missing for this event?",
  "💰 Explain my budget breakdown",
  "👶 Switch to Kids Superhero Party"
];

export const Chatbot: React.FC = () => {
  const {
    chatMessages,
    sendChatMessage,
    isChatOpen,
    setIsChatOpen,
    optimizeBudget,
    setCurrentStep,
    shoppingList
  } = useApp();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [chatMessages, isChatOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatMessage(input.trim());
    setInput('');
  };

  const handleQuickPrompt = (prompt: string) => {
    sendChatMessage(prompt);
  };

  if (!isChatOpen) {
    return (
      <button
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-cymbal-700 to-cymbal-500 hover:from-cymbal-800 hover:to-cymbal-600 text-white shadow-xl shadow-cymbal-600/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 group cursor-pointer"
        aria-label="Open CymbalMart Assistant"
      >
        <div className="relative">
          <Bot className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-cymbal-600 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-cymbal-600 rounded-full" />
        </div>
        <span className="font-bold text-xs pr-1">Ask AI Assistant</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fadeIn">
      
      {/* Top Header */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-slate-800 to-cymbal-900 text-white flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cymbal-500/20 border border-cymbal-400/40 flex items-center justify-center text-cymbal-300">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm tracking-tight">CymbalMart Assistant</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <p className="text-[10px] text-slate-400">Party Planner AI • Active List Sync</p>
          </div>
        </div>

        <button
          onClick={() => setIsChatOpen(false)}
          className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          aria-label="Close Assistant"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 text-xs">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-white ${
                  isUser
                    ? 'bg-slate-800'
                    : 'bg-gradient-to-tr from-cymbal-600 to-indigo-600 shadow-xs'
                }`}
              >
                {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              {/* Message Bubble */}
              <div
                className={`max-w-[80%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? 'bg-cymbal-600 text-white rounded-tr-xs shadow-xs'
                    : 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs shadow-xs'
                }`}
              >
                <div>{msg.text}</div>
                
                {/* Action Buttons inside chat */}
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {msg.actions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          if (act.actionType === 'optimize_budget') {
                            optimizeBudget();
                          } else if (act.actionType === 'finalize') {
                            setCurrentStep('checkout');
                          } else if (act.payload === 'preset_kids') {
                            sendChatMessage("Switch to Kids Superhero Birthday");
                          } else if (act.payload === 'preset_corporate') {
                            sendChatMessage("Switch to Corporate Team Building");
                          } else if (act.payload === 'preset_wedding') {
                            sendChatMessage("Switch to Outdoor Wedding Reception");
                          }
                        }}
                        className="px-2.5 py-1 bg-cymbal-50 hover:bg-cymbal-100 text-cymbal-700 font-bold text-[11px] rounded-lg border border-cymbal-200 transition-all active:scale-95 flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-cymbal-500" />
                        <span>{act.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div
                  className={`text-[9px] mt-1 font-medium ${
                    isUser ? 'text-white/70 text-right' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="px-3 py-2 bg-white border-t border-slate-100 overflow-x-auto no-scrollbar flex items-center gap-1.5">
        {SUGGESTED_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleQuickPrompt(prompt)}
            className="px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-cymbal-50 hover:text-cymbal-700 text-slate-700 rounded-full border border-slate-200 whitespace-nowrap transition-all flex-shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Input Bar */}
      <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask CymbalMart Assistant (e.g. 'Add 10 cups')..."
          className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500 bg-slate-50 focus:bg-white"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="p-2.5 bg-cymbal-600 hover:bg-cymbal-700 disabled:opacity-40 text-white rounded-xl shadow-xs active:scale-95 transition-all flex-shrink-0"
          aria-label="Send message"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
};
