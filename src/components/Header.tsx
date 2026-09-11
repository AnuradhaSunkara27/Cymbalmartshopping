import React from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Mic, MessageSquare, Sparkles, RefreshCw, Calendar, Users, DollarSign, Github } from 'lucide-react';
import { budgetService } from '../services/budgetService';

export const Header: React.FC = () => {
  const {
    currentStep,
    setCurrentStep,
    shoppingList,
    budgetSummary,
    isChatOpen,
    setIsChatOpen,
    isVoiceModalOpen,
    setIsVoiceModalOpen,
    eventDetails,
    resetAll
  } = useApp();

  const totalItemsCount = shoppingList.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentStep('form')}
              className="flex items-center gap-2.5 group text-left focus:outline-none focus:ring-2 focus:ring-cymbal-500 rounded-lg p-1"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cymbal-600 to-cymbal-400 flex items-center justify-center text-white shadow-md shadow-cymbal-500/25 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-xl tracking-tight text-slate-900">
                    Cymbal<span className="text-cymbal-600">Mart</span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-cymbal-100 text-cymbal-800 rounded-full">
                    AI Agent
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">Party Planner & Budget Shopping</p>
              </div>
            </button>
          </div>

          {/* Navigation / Step Progress */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80">
            <button
              onClick={() => setCurrentStep('form')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentStep === 'form'
                  ? 'bg-white text-cymbal-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              1. Event Setup
            </button>
            <button
              onClick={() => {
                if (shoppingList.length > 0) setCurrentStep('list');
              }}
              disabled={shoppingList.length === 0}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentStep === 'list'
                  ? 'bg-white text-cymbal-700 shadow-sm'
                  : shoppingList.length > 0
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 cursor-not-allowed'
              }`}
            >
              2. Shopping Plan ({shoppingList.length})
            </button>
            <button
              onClick={() => {
                if (shoppingList.length > 0) setCurrentStep('timeline');
              }}
              disabled={shoppingList.length === 0}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentStep === 'timeline'
                  ? 'bg-white text-cymbal-700 shadow-sm'
                  : shoppingList.length > 0
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 cursor-not-allowed'
              }`}
            >
              3. Host Timeline
            </button>
            <button
              onClick={() => {
                if (shoppingList.length > 0) setCurrentStep('checkout');
              }}
              disabled={shoppingList.length === 0}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentStep === 'checkout' || currentStep === 'success'
                  ? 'bg-white text-cymbal-700 shadow-sm'
                  : shoppingList.length > 0
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-400 cursor-not-allowed'
              }`}
            >
              4. Finalize & Review
            </button>
          </nav>

          {/* Action Buttons & Status Indicators */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Live Budget Pill (Desktop) */}
            {shoppingList.length > 0 && (
              <div
                onClick={() => setCurrentStep('list')}
                className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer transition-colors ${
                  budgetSummary.status === 'over'
                    ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                    : budgetSummary.status === 'close'
                    ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                }`}
                title="Current shopping total vs budget"
              >
                <span>Total: {budgetService.formatCurrency(budgetSummary.shoppingTotal)}</span>
                <span className="text-slate-300">|</span>
                <span className="font-normal text-slate-500">
                  Budget: {budgetService.formatCurrency(budgetSummary.plannedBudget)}
                </span>
              </div>
            )}

            {/* Voice Assistant Button */}
            <button
              onClick={() => setIsVoiceModalOpen(!isVoiceModalOpen)}
              className="relative flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-indigo-500/20 hover:from-violet-700 hover:to-indigo-700 active:scale-95 transition-all"
              title="Speak voice commands (Hands-free mode)"
              aria-label="Voice Assistant"
            >
              <Mic className="w-4 h-4 animate-pulse" />
              <span className="hidden sm:inline">Voice AI</span>
            </button>

            {/* Chatbot Button */}
            <button
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="relative p-2 sm:px-3 sm:py-2 text-xs font-bold rounded-xl bg-cymbal-600 hover:bg-cymbal-700 text-white shadow-md shadow-cymbal-600/20 active:scale-95 transition-all flex items-center gap-1.5"
              title="Open CymbalMart Assistant"
              aria-label="CymbalMart Assistant Chat"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Assistant</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 absolute top-1 right-1 sm:static sm:w-2 sm:h-2" />
            </button>

            {/* Shopping Cart Button */}
            {shoppingList.length > 0 && (
              <button
                onClick={() => setCurrentStep('list')}
                className="relative p-2 sm:px-3 sm:py-2 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-all flex items-center gap-1.5"
                title="View shopping list"
                aria-label="Shopping List Cart"
              >
                <ShoppingBag className="w-4 h-4 text-cymbal-600" />
                <span className="hidden sm:inline">{shoppingList.length} items</span>
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-extrabold bg-cymbal-600 text-white rounded-full">
                  {totalItemsCount}
                </span>
              </button>
            )}

            {/* GitHub Repo / Author Link */}
            <a
              href="https://github.com/AnuradhaSunkara27"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-semibold"
              title="View AnuradhaSunkara27 GitHub Profile & Repository"
              aria-label="GitHub Repository"
            >
              <Github className="w-4 h-4 text-slate-800" />
              <span className="hidden xl:inline">GitHub</span>
            </a>

            {/* Reset / New Event button */}
            <button
              onClick={resetAll}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              title="Reset / Start New Event"
              aria-label="Reset Party Planner"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
