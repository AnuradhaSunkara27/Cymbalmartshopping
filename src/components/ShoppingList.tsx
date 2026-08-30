import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingItem, ProductCategory } from '../types';
import { ShoppingItemCard } from './ShoppingItemCard';
import { ShoppingItemEditModal } from './ShoppingItemEditModal';
import { AddProductModal } from './AddProductModal';
import { BudgetSummary } from './BudgetSummary';
import { budgetService } from '../services/budgetService';
import {
  Plus,
  Sparkles,
  RefreshCw,
  Search,
  SlidersHorizontal,
  ArrowRight,
  Trash2,
  Layers,
  ChevronRight,
  PackageOpen,
  Zap,
  Info
} from 'lucide-react';

export const ShoppingList: React.FC = () => {
  const {
    shoppingList,
    eventDetails,
    generatePlan,
    clearShoppingList,
    setCurrentStep,
    optimizeBudget
  } = useApp();

  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPriority, setSelectedPriority] = useState<string>('All');

  // Categories present in list
  const activeCategories = Array.from(new Set(shoppingList.map((i) => i.category)));

  // Filtered items
  const filteredItems = shoppingList.filter((item) => {
    const matchesSearch =
      searchFilter === '' ||
      item.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchFilter.toLowerCase())) ||
      (item.reason && item.reason.toLowerCase().includes(searchFilter.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesPriority = selectedPriority === 'All' || item.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  // Group items by category
  const groupedItems = filteredItems.reduce<Record<string, ShoppingItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* Event Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-cymbal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-cymbal-500/20 text-cymbal-300 border border-cymbal-400/30">
              {eventDetails.eventType}
            </span>
            <span className="text-xs text-slate-400">Date: {eventDetails.date}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 tracking-tight">
            Curated Shopping Plan: {eventDetails.theme} Theme
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Calculated for <strong className="text-white">{eventDetails.guestCount} guests</strong> with target budget of <strong className="text-white">₹{eventDetails.budget.toLocaleString('en-IN')}</strong>.
            {eventDetails.specialRequests && (
              <span className="block text-xs text-slate-400 mt-1 italic">
                Constraints: "{eventDetails.specialRequests}"
              </span>
            )}
          </p>
        </div>

        {/* Quick Top Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 rounded-xl text-xs font-bold shadow-sm active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4 text-cymbal-600" />
            <span>Add Item</span>
          </button>

          <button
            onClick={() => generatePlan(eventDetails)}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 active:scale-95 transition-all"
            title="Regenerate all recommendations"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Regenerate</span>
          </button>

          <button
            onClick={() => setCurrentStep('checkout')}
            disabled={shoppingList.length === 0}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-cymbal-500 hover:bg-cymbal-600 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-cymbal-500/25 active:scale-95 transition-all disabled:opacity-50"
          >
            <span>Proceed to Final Plan</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Budget Summary Card Component */}
      <BudgetSummary />

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search items in list..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cymbal-500 bg-slate-50 focus:bg-white"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-start md:justify-end">
          
          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
          >
            <option value="All">All Categories ({shoppingList.length})</option>
            {activeCategories.map((c) => {
              const count = shoppingList.filter((i) => i.category === c).length;
              return (
                <option key={c} value={c}>
                  {c} ({count})
                </option>
              );
            })}
          </select>

          {/* Priority Dropdown */}
          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-cymbal-500"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium</option>
            <option value="Low">Optional / Low</option>
          </select>

          {/* Clear List */}
          <button
            onClick={clearShoppingList}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
            title="Clear entire shopping list"
          >
            <Trash2 className="w-4 h-4" />
          </button>

        </div>
      </div>

      {/* Items Section Grouped by Category */}
      {shoppingList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
          <PackageOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Your shopping list is empty</h3>
          <p className="text-xs text-slate-500 mt-1 mb-5">
            Generate smart recommendations based on your event or manually add items.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => generatePlan(eventDetails)}
              className="px-4 py-2.5 bg-cymbal-600 hover:bg-cymbal-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              Generate AI Plan
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all"
            >
              + Add Catalog Item
            </button>
          </div>
        </div>
      ) : Object.keys(groupedItems).length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
          <p className="text-sm font-semibold text-slate-600">No items match your filter settings.</p>
          <button
            onClick={() => {
              setSearchFilter('');
              setSelectedCategory('All');
              setSelectedPriority('All');
            }}
            className="mt-3 text-xs font-bold text-cymbal-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([category, items]) => {
            const categoryCost = items.reduce((sum, i) => sum + i.totalPrice, 0);
            return (
              <div key={category} className="space-y-3">
                
                {/* Category Group Header */}
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cymbal-600" />
                    <h3 className="text-base font-extrabold text-slate-900">{category}</h3>
                    <span className="text-xs font-semibold text-slate-400">({items.length} items)</span>
                  </div>
                  <div className="text-xs font-extrabold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
                    Category Total: {budgetService.formatCurrency(categoryCost)}
                  </div>
                </div>

                {/* Grid of Shopping Items */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => (
                    <ShoppingItemCard
                      key={item.id}
                      item={item}
                      onEdit={(target) => setEditingItem(target)}
                    />
                  ))}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Floating Bottom Bar on Mobile */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 flex items-center justify-between shadow-lg">
        <div>
          <div className="text-[10px] text-slate-400 uppercase font-bold">Total</div>
          <div className="text-sm font-extrabold text-slate-900">
            {budgetService.formatCurrency(shoppingList.reduce((s, i) => s + i.totalPrice, 0))}
          </div>
        </div>
        <button
          onClick={() => setCurrentStep('checkout')}
          className="px-4 py-2 bg-cymbal-600 text-white font-bold text-xs rounded-xl shadow-sm"
        >
          Review Plan ({shoppingList.length}) →
        </button>
      </div>

      {/* Modals */}
      <ShoppingItemEditModal
        item={editingItem}
        onClose={() => setEditingItem(null)}
      />

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

    </div>
  );
};
