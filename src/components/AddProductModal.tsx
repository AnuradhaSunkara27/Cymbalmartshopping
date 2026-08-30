import React, { useState } from 'react';
import { Product, ProductCategory, PriorityLevel } from '../types';
import { useApp } from '../context/AppContext';
import { productService } from '../services/productService';
import { budgetService } from '../services/budgetService';
import { X, Search, Plus, Sparkles, Filter, Tag, Check } from 'lucide-react';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose }) => {
  const { addItem, addCustomItem, shoppingList } = useApp();

  const [activeTab, setActiveTab] = useState<'catalog' | 'custom'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Custom Item Form State
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState<ProductCategory>('Party Supplies');
  const [customPrice, setCustomPrice] = useState<number>(200);
  const [customQty, setCustomQty] = useState<number>(1);
  const [customPriority, setCustomPriority] = useState<PriorityLevel>('Medium');
  const [customReason, setCustomReason] = useState('Special host requirement');

  if (!isOpen) return null;

  const categories = ['All', ...productService.getCategories()];

  const allProducts = productService.getAllProducts();
  const filteredProducts = allProducts.filter((p) => {
    const matchesSearch =
      searchQuery === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    addCustomItem({
      name: customName.trim(),
      category: customCategory,
      unitPrice: Math.max(1, customPrice),
      quantity: Math.max(1, customQty),
      priority: customPriority,
      reason: customReason
    });

    setCustomName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Add Item to Shopping Plan</h3>
            <p className="text-xs text-slate-500">Browse CymbalMart catalog or add a custom item</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex border-b border-slate-200 px-5 pt-3 gap-4 bg-white">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`pb-3 text-xs font-bold transition-all relative ${
              activeTab === 'catalog'
                ? 'text-cymbal-600 border-b-2 border-cymbal-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            CymbalMart Catalog ({allProducts.length} Items)
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`pb-3 text-xs font-bold transition-all relative ${
              activeTab === 'custom'
                ? 'text-cymbal-600 border-b-2 border-cymbal-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            + Create Custom Item
          </button>
        </div>

        {/* Content */}
        {activeTab === 'catalog' ? (
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            
            {/* Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, keywords (e.g. plates, balloons, juice)..."
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500 bg-slate-50 focus:bg-white"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Product List */}
            <div className="space-y-2.5">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-10 text-slate-400 text-xs">
                  No catalog products found matching your search.
                </div>
              ) : (
                filteredProducts.map((p) => {
                  const alreadyInList = shoppingList.find((i) => i.productId === p.id);
                  return (
                    <div
                      key={p.id}
                      className="p-3.5 rounded-2xl border border-slate-200 hover:border-cymbal-300 hover:shadow-xs transition-all flex items-center justify-between gap-3 bg-white"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold text-cymbal-700 bg-cymbal-50 px-2 py-0.5 rounded-full">
                            {p.category}
                          </span>
                          <span className="text-xs font-bold text-slate-900 truncate">{p.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{p.description}</p>
                        <div className="flex items-center gap-3 mt-1 text-[11px]">
                          <span className="font-extrabold text-slate-800">
                            {budgetService.formatCurrency(p.price)}
                          </span>
                          <span className="text-slate-400">/ {p.unitLabel}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => addItem(p, 1, 'Added by user from catalog')}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          alreadyInList
                            ? 'bg-cymbal-50 text-cymbal-700 hover:bg-cymbal-100 border border-cymbal-200'
                            : 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                        }`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{alreadyInList ? `Add (+${alreadyInList.quantity})` : 'Add'}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        ) : (
          /* Custom Item Form */
          <form onSubmit={handleAddCustom} className="flex-1 overflow-y-auto p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Item / Service Name *</label>
              <input
                type="text"
                required
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Custom Birthday Cake, Photography Service, Special Gift Basket"
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as ProductCategory)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500 bg-white"
                >
                  {productService.getCategories().map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Priority</label>
                <select
                  value={customPriority}
                  onChange={(e) => setCustomPriority(e.target.value as PriorityLevel)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500 bg-white"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low / Optional</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={customQty}
                  onChange={(e) => setCustomQty(parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Unit Price (₹)</label>
                <input
                  type="number"
                  min="1"
                  value={customPrice}
                  onChange={(e) => setCustomPrice(parseInt(e.target.value, 10) || 1)}
                  className="w-full px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Notes / Reason</label>
              <input
                type="text"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                placeholder="Reason or specifications"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
              />
            </div>

            <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">Total for this item:</span>
              <span className="text-sm font-extrabold text-slate-900">
                {budgetService.formatCurrency(customQty * customPrice)}
              </span>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-cymbal-600 hover:bg-cymbal-700 text-white text-xs font-bold rounded-xl shadow-sm"
              >
                Add Custom Item
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
