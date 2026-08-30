import React, { useState } from 'react';
import { ShoppingItem, PriorityLevel, ProductCategory } from '../types';
import { useApp } from '../context/AppContext';
import { X, Check, Trash2, IndianRupee, Tag } from 'lucide-react';
import { budgetService } from '../services/budgetService';
import { CYMBALMART_PRODUCTS } from '../data/products';

interface ShoppingItemEditModalProps {
  item: ShoppingItem | null;
  onClose: () => void;
}

export const ShoppingItemEditModal: React.FC<ShoppingItemEditModalProps> = ({ item, onClose }) => {
  const { updateItem, removeItem } = useApp();

  if (!item) return null;

  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(item.quantity);
  const [unitPrice, setUnitPrice] = useState(item.unitPrice);
  const [priority, setPriority] = useState<PriorityLevel>(item.priority);
  const [reason, setReason] = useState(item.reason || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateItem(item.id, {
      name,
      quantity: Math.max(1, quantity),
      unitPrice: Math.max(1, unitPrice),
      priority,
      reason
    });
    onClose();
  };

  const handleDelete = () => {
    removeItem(item.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Edit Shopping Item</h3>
            <p className="text-xs text-slate-500">{item.category}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4 mt-4">
          
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-cymbal-500 focus:outline-none"
            />
          </div>

          {/* Quantity & Unit Price */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-cymbal-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Unit Price (₹)</label>
              <input
                type="number"
                min="1"
                value={unitPrice}
                onChange={(e) => setUnitPrice(parseInt(e.target.value, 10) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-cymbal-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Calculated Total preview */}
          <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600">Calculated Item Total:</span>
            <span className="text-sm font-extrabold text-slate-900">
              {budgetService.formatCurrency(quantity * unitPrice)}
            </span>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Priority Level</label>
            <div className="grid grid-cols-3 gap-2">
              {(['High', 'Medium', 'Low'] as PriorityLevel[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                    priority === p
                      ? 'bg-cymbal-600 text-white border-cymbal-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Reason / Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Recommendation Reason / Notes</label>
            <textarea
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-cymbal-500 focus:outline-none resize-none"
            />
          </div>

          {/* Alternative Product Suggestions */}
          {(() => {
            const product = CYMBALMART_PRODUCTS.find((p) => p.id === item.productId);
            const altId = product?.valueAlternativeId;
            const altProduct = altId ? CYMBALMART_PRODUCTS.find((p) => p.id === altId) : null;
            if (!altProduct) return null;

            const diff = (item.unitPrice - altProduct.price) * item.quantity;
            return (
              <div className="p-3 bg-cymbal-50/70 border border-cymbal-200 rounded-2xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-cymbal-900 uppercase">💡 Value Alternative Available</span>
                  <span className="text-xs font-extrabold text-emerald-700">Save ₹{diff.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-xs text-slate-700 mb-2">
                  <strong>{altProduct.name}</strong> ({budgetService.formatCurrency(altProduct.price)} / {altProduct.unitLabel})
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setName(altProduct.name);
                    setUnitPrice(altProduct.price);
                    setReason(`Swapped for value alternative: ${altProduct.name}`);
                  }}
                  className="w-full py-1.5 px-3 bg-cymbal-600 hover:bg-cymbal-700 text-white text-xs font-bold rounded-xl shadow-xs transition-all"
                >
                  ⚡ Swap to {altProduct.name.split(' ')[0]} ({budgetService.formatCurrency(altProduct.price)})
                </button>
              </div>
            );
          })()}

          {/* Footer Buttons */}
          <div className="pt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Item</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2.5 bg-cymbal-600 hover:bg-cymbal-700 text-white text-xs font-bold rounded-xl shadow-md transition-all active:scale-95"
              >
                <Check className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
