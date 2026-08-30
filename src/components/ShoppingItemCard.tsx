import React from 'react';
import { ShoppingItem } from '../types';
import { useApp } from '../context/AppContext';
import { budgetService } from '../services/budgetService';
import { Plus, Minus, Trash2, Edit3, Sparkles, Tag, ShieldAlert } from 'lucide-react';

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onEdit: (item: ShoppingItem) => void;
}

export const ShoppingItemCard: React.FC<ShoppingItemCardProps> = ({ item, onEdit }) => {
  const { incrementQuantity, decrementQuantity, updateItemQuantity, removeItem } = useApp();

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 text-rose-800">High Priority</span>;
      case 'Medium':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">Medium</span>;
      case 'Low':
        return <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-600">Optional</span>;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
      <div>
        
        {/* Category & Priority Row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold text-cymbal-700 bg-cymbal-50 px-2.5 py-0.5 rounded-full border border-cymbal-100">
            {item.category}
          </span>
          <div className="flex items-center gap-1.5">
            {getPriorityBadge(item.priority)}
            {item.isCustom && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-100 text-purple-800">
                Custom
              </span>
            )}
          </div>
        </div>

        {/* Product Name */}
        <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug group-hover:text-cymbal-600 transition-colors">
          {item.name}
        </h4>

        {/* Description / Unit label */}
        {item.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        )}

        {/* Recommendation Reason */}
        {item.reason && (
          <div className="mt-2.5 flex items-start gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600">
            <Sparkles className="w-3.5 h-3.5 text-cymbal-500 flex-shrink-0 mt-0.5" />
            <span className="leading-tight">{item.reason}</span>
          </div>
        )}

      </div>

      {/* Pricing & Quantity Controls Row */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        
        {/* Unit Price & Total Price */}
        <div>
          <div className="text-[11px] text-slate-400 font-medium">
            {budgetService.formatCurrency(item.unitPrice)} / {item.unitLabel || 'unit'}
          </div>
          <div className="text-base font-extrabold text-slate-900">
            {budgetService.formatCurrency(item.totalPrice)}
          </div>
        </div>

        {/* Actions & Quantity Adjuster */}
        <div className="flex items-center gap-2">
          
          {/* Quantity Stepper */}
          <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
            <button
              onClick={() => decrementQuantity(item.id)}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-slate-700 hover:bg-slate-50 shadow-xs active:scale-95 transition-all"
              title="Decrease quantity"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>

            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                updateItemQuantity(item.id, isNaN(val) ? 1 : Math.max(1, val));
              }}
              className="w-10 text-center text-xs font-bold text-slate-800 bg-transparent focus:outline-none"
              aria-label="Item quantity"
            />

            <button
              onClick={() => incrementQuantity(item.id)}
              className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-slate-700 hover:bg-slate-50 shadow-xs active:scale-95 transition-all"
              title="Increase quantity"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Edit Button */}
          <button
            onClick={() => onEdit(item)}
            className="p-2 text-slate-400 hover:text-cymbal-600 hover:bg-cymbal-50 rounded-xl transition-colors"
            title="Edit item details"
            aria-label="Edit item"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          {/* Remove Button */}
          <button
            onClick={() => removeItem(item.id)}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
            title="Remove item from list"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>

        </div>

      </div>

    </div>
  );
};
