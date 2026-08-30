import React from 'react';
import { useApp } from '../context/AppContext';
import { budgetService } from '../services/budgetService';
import {
  CheckCircle,
  ArrowLeft,
  Printer,
  Download,
  Share2,
  Sparkles,
  Layers,
  Calendar,
  Users,
  IndianRupee,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Store
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const FinalPlan: React.FC = () => {
  const {
    eventDetails,
    shoppingList,
    budgetSummary,
    setCurrentStep,
    finalizeOrder,
    showToast
  } = useApp();

  const handleFinalize = () => {
    // Trigger confetti celebration
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti triggered');
    }
    finalizeOrder();
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(
        JSON.stringify(
          {
            event: eventDetails,
            summary: budgetSummary,
            items: shoppingList
          },
          null,
          2
        )
      );
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `CymbalMart_Party_Plan_${eventDetails.theme.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Downloaded shopping plan as JSON.', 'success');
  };

  const handleDownloadCSV = () => {
    const csvContent = budgetService.generateCSV(eventDetails, shoppingList, budgetSummary);
    const dataStr = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `CymbalMart_Party_Plan_${eventDetails.theme.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Exported shopping plan to CSV table.', 'success');
  };

  // Group items by category for review
  const groupedItems = shoppingList.reduce<Record<string, typeof shoppingList>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const totalItemCount = shoppingList.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={() => setCurrentStep('list')}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Edit Shopping List</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Print Plan</span>
          </button>

          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* Hero Review Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cymbal-50 text-cymbal-700 text-xs font-extrabold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cymbal-600" />
              Final Event Plan Review
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {eventDetails.eventType} ({eventDetails.theme})
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Curated by CymbalMart Party Planner Shopping Agent
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end">
            <span className="text-xs font-bold text-slate-500 uppercase">Estimated Total</span>
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {budgetService.formatCurrency(budgetSummary.shoppingTotal)}
            </span>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full mt-1 ${
                budgetSummary.status === 'over'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {budgetSummary.status === 'over'
                ? `₹${Math.abs(budgetSummary.remainingBudget).toLocaleString('en-IN')} Over Budget`
                : `₹${budgetSummary.remainingBudget.toLocaleString('en-IN')} Under Budget (${budgetSummary.percentageUsed}%)`}
            </span>
          </div>
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs">
          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Event Date</span>
            <span className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              {eventDetails.date}
            </span>
          </div>

          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Guests</span>
            <span className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-500" />
              {eventDetails.guestCount} Attendees
            </span>
          </div>

          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Target Budget</span>
            <span className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
              <IndianRupee className="w-3.5 h-3.5 text-slate-500" />
              {budgetService.formatCurrency(eventDetails.budget)}
            </span>
          </div>

          <div>
            <span className="text-slate-400 font-bold uppercase text-[10px] block">Total Items</span>
            <span className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
              <ShoppingBag className="w-3.5 h-3.5 text-slate-500" />
              {shoppingList.length} Products ({totalItemCount} Units)
            </span>
          </div>
        </div>

        {/* Categorized Items Breakdown Table */}
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
            Shopping List Itemization
          </h3>

          <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100/90 text-slate-700 font-bold border-b border-slate-200">
                  <th className="p-3.5">Product & Details</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5 text-center">Qty</th>
                  <th className="p-3.5 text-right">Unit Price</th>
                  <th className="p-3.5 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {shoppingList.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      {item.reason && (
                        <div className="text-[10px] text-slate-500 italic mt-0.5">{item.reason}</div>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="p-3.5 text-center font-bold text-slate-800">
                      {item.quantity}
                    </td>
                    <td className="p-3.5 text-right text-slate-600 font-medium">
                      {budgetService.formatCurrency(item.unitPrice)}
                    </td>
                    <td className="p-3.5 text-right font-extrabold text-slate-900">
                      {budgetService.formatCurrency(item.totalPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 font-extrabold text-slate-900 border-t-2 border-slate-200">
                  <td colSpan={4} className="p-3.5 text-right uppercase text-[11px] text-slate-500">
                    Grand Total
                  </td>
                  <td className="p-3.5 text-right text-base text-slate-900 font-black">
                    {budgetService.formatCurrency(budgetSummary.shoppingTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Fulfillment Options Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-cymbal-50/60 border border-cymbal-100 flex items-start gap-3">
            <Store className="w-5 h-5 text-cymbal-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-cymbal-900">CymbalMart Express Store Pickup</h4>
              <p className="text-[11px] text-cymbal-700 mt-0.5">
                Ready in 2 hours at your nearest CymbalMart superstore with dedicated party staging.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100 flex items-start gap-3">
            <Truck className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-indigo-900">Doorstep Event Delivery</h4>
              <p className="text-[11px] text-indigo-700 mt-0.5">
                Scheduled delivery right before your event date with cold packaging for perishables.
              </p>
            </div>
          </div>
        </div>

        {/* Finalize Button */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Price Match Guarantee & Hassle-free CymbalMart Returns</span>
          </div>

          <button
            onClick={handleFinalize}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cymbal-600 via-cymbal-500 to-indigo-600 hover:from-cymbal-700 hover:to-indigo-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-cymbal-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Finalize Shopping Plan</span>
          </button>
        </div>

      </div>

    </div>
  );
};
