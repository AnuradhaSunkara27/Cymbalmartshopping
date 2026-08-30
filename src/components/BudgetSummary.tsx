import React from 'react';
import { useApp } from '../context/AppContext';
import { budgetService } from '../services/budgetService';
import {
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  Sparkles,
  Zap,
  DollarSign,
  PieChart,
  ShoppingBag
} from 'lucide-react';

export const BudgetSummary: React.FC = () => {
  const { budgetSummary, optimizeBudget, shoppingList, eventDetails } = useApp();

  const { plannedBudget, shoppingTotal, remainingBudget, percentageUsed, status } = budgetSummary;

  let statusBadge = (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
      <CheckCircle2 className="w-3.5 h-3.5" />
      Within Budget
    </span>
  );

  let progressColor = 'bg-emerald-500';

  if (status === 'over') {
    statusBadge = (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 animate-pulse">
        <AlertTriangle className="w-3.5 h-3.5" />
        Over Budget
      </span>
    );
    progressColor = 'bg-rose-500';
  } else if (status === 'close') {
    statusBadge = (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
        <AlertTriangle className="w-3.5 h-3.5" />
        Near Budget Limit
      </span>
    );
    progressColor = 'bg-amber-500';
  }

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
      
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Budget Analytics</h2>
            {statusBadge}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time calculation for {shoppingList.length} items ({eventDetails.guestCount} guests)
          </p>
        </div>

        {/* 1-Click Optimize Button */}
        <button
          onClick={optimizeBudget}
          className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-md shadow-amber-500/20 active:scale-95 transition-all"
          title="Optimize items to maximize budget savings"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Optimize Budget</span>
        </button>
      </div>

      {/* Over Budget Alert Banner */}
      {status === 'over' && (
        <div className="mt-4 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-rose-900">
                Your shopping plan is over budget by {budgetService.formatCurrency(Math.abs(remainingBudget))}.
              </h4>
              <p className="text-xs text-rose-700 mt-0.5">
                Click "Optimize Budget" to replace premium items with value alternatives or reduce non-essential quantities.
              </p>
            </div>
          </div>
          <button
            onClick={optimizeBudget}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all whitespace-nowrap active:scale-95"
          >
            ⚡ Auto-Fix Budget
          </button>
        </div>
      )}

      {/* Budget Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        
        {/* Planned Budget */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Planned Budget</span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            {budgetService.formatCurrency(plannedBudget)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Target cap</div>
        </div>

        {/* Shopping Total */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Shopping Total</span>
          <div className={`text-lg sm:text-xl font-extrabold mt-1 ${status === 'over' ? 'text-rose-600' : 'text-slate-900'}`}>
            {budgetService.formatCurrency(shoppingTotal)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Sum of all items</div>
        </div>

        {/* Remaining Budget */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
            {remainingBudget >= 0 ? 'Remaining' : 'Deficit'}
          </span>
          <div
            className={`text-lg sm:text-xl font-extrabold mt-1 ${
              remainingBudget >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {remainingBudget >= 0 ? '+' : '-'}
            {budgetService.formatCurrency(Math.abs(remainingBudget))}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {remainingBudget >= 0 ? 'Available surplus' : 'Needs adjustment'}
          </div>
        </div>

        {/* Percentage Used */}
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
          <span className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Budget Used</span>
          <div className={`text-lg sm:text-xl font-extrabold mt-1 ${status === 'over' ? 'text-rose-600' : 'text-slate-900'}`}>
            {percentageUsed}%
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {status === 'over' ? 'Exceeds target' : `${100 - percentageUsed}% free`}
          </div>
        </div>

      </div>

      {/* Visual Progress Bar */}
      <div className="mt-5">
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
          <span>Budget Allocation Progress</span>
          <span>{budgetService.formatCurrency(shoppingTotal)} / {budgetService.formatCurrency(plannedBudget)}</span>
        </div>
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${Math.min(100, percentageUsed)}%` }}
          />
        </div>
      </div>

      {/* Category Spend Distribution Chart */}
      {shoppingList.length > 0 && (
        <div className="mt-5 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
              Spend Distribution by Category
            </span>
            <span className="text-[11px] text-slate-400">
              {budgetService.getCategoryBreakdown(shoppingList).length} Categories
            </span>
          </div>

          <div className="space-y-2">
            {budgetService.getCategoryBreakdown(shoppingList).map((cat) => (
              <div key={cat.category} className="text-xs">
                <div className="flex justify-between text-slate-700 mb-1">
                  <span className="font-semibold text-slate-800">{cat.category} ({cat.itemCount} items)</span>
                  <span className="font-extrabold text-slate-900">
                    {budgetService.formatCurrency(cat.totalCost)} <span className="text-slate-400 font-normal">({cat.percentage}%)</span>
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cymbal-500 to-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
