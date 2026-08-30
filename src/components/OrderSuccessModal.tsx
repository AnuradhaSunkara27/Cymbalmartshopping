import React from 'react';
import { useApp } from '../context/AppContext';
import { budgetService } from '../services/budgetService';
import {
  CheckCircle2,
  Sparkles,
  Calendar,
  PackageCheck,
  ShoppingBag,
  RefreshCw,
  Printer,
  Share2,
  Clock,
  MapPin
} from 'lucide-react';

export const OrderSuccessModal: React.FC = () => {
  const {
    currentStep,
    orderNumber,
    eventDetails,
    budgetSummary,
    shoppingList,
    resetAll,
    setCurrentStep,
    showToast
  } = useApp();

  if (currentStep !== 'success') return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-center relative overflow-hidden">
        
        {/* Confetti / Badge Glow */}
        <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Plan Ready for Checkout
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Your CymbalMart Party Plan is Ready!
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-md mx-auto">
          Your party shopping list has been prepared and reserved. You can take this reservation code to any CymbalMart store or complete express checkout.
        </p>

        {/* Order Reference Box */}
        <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Party Plan Reservation Code
          </div>
          <div className="text-2xl font-black text-cymbal-700 tracking-widest mt-1">
            {orderNumber || 'CYMBAL-789421'}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-around text-xs text-slate-600">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Event</span>
              <strong className="text-slate-800">{eventDetails.eventType}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Total Cost</span>
              <strong className="text-slate-800">{budgetService.formatCurrency(budgetSummary.shoppingTotal)}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Items</span>
              <strong className="text-slate-800">{shoppingList.length} products</strong>
            </div>
          </div>
        </div>

        {/* Timeline details */}
        <div className="space-y-2 text-left bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-xs text-slate-600">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-cymbal-600" />
            <span>Reserved for pickup before <strong>{eventDetails.date}</strong></span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-indigo-600" />
            <span>Valid at all CymbalMart Superstores & Party Express Centers</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5 justify-center">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Reservation</span>
          </button>

          <button
            onClick={() => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(`CymbalMart Party Plan: ${orderNumber} - ${budgetService.formatCurrency(budgetSummary.shoppingTotal)} for ${eventDetails.eventType}`);
                showToast('Copied plan reference to clipboard!', 'success');
              }
            }}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span>Copy Reference</span>
          </button>

          <button
            onClick={resetAll}
            className="flex items-center justify-center gap-1.5 px-6 py-2.5 bg-cymbal-600 hover:bg-cymbal-700 text-white text-xs font-bold rounded-xl shadow-md transition-all active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Plan Another Event</span>
          </button>
        </div>

      </div>
    </div>
  );
};
