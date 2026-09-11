import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  EventDetails,
  ShoppingItem,
  BudgetSummary,
  ChatMessage,
  Product,
  EventType
} from '../types';
import { budgetService } from '../services/budgetService';
import { recommendationService } from '../services/recommendationService';
import { productService } from '../services/productService';
import { parseVoiceCommand } from '../services/voiceService';
import { CYMBALMART_PRODUCTS } from '../data/products';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  eventDetails: EventDetails;
  setEventDetails: React.Dispatch<React.SetStateAction<EventDetails>>;
  updateEventField: <K extends keyof EventDetails>(field: K, value: EventDetails[K]) => void;
  shoppingList: ShoppingItem[];
  budgetSummary: BudgetSummary;
  currentStep: 'form' | 'list' | 'timeline' | 'checkout' | 'success';
  setCurrentStep: (step: 'form' | 'list' | 'timeline' | 'checkout' | 'success') => void;
  
  // Shopping List Operations
  generatePlan: (customDetails?: EventDetails) => void;
  addItem: (product: Product, quantity?: number, reason?: string) => void;
  addCustomItem: (item: { name: string; category: any; unitPrice: number; quantity: number; priority: any; reason?: string }) => void;
  updateItemQuantity: (id: string, quantity: number) => void;
  incrementQuantity: (id: string, step?: number) => void;
  decrementQuantity: (id: string, step?: number) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<ShoppingItem>) => void;
  optimizeBudget: () => { savings: number; changes: string[] };
  clearShoppingList: () => void;
  resetAll: () => void;

  // Chatbot State & Actions
  chatMessages: ChatMessage[];
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  sendChatMessage: (text: string) => void;

  // Voice Assistant
  isVoiceModalOpen: boolean;
  setIsVoiceModalOpen: (open: boolean) => void;
  executeVoiceCommand: (text: string) => string;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  // Order Details
  orderNumber: string;
  finalizeOrder: () => void;
}

const defaultEventDetails: EventDetails = {
  eventType: "Children's Birthday Party",
  theme: 'Superhero',
  guestCount: 15,
  budget: 5000,
  date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  specialRequests: ''
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [eventDetails, setEventDetails] = useState<EventDetails>(defaultEventDetails);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [currentStep, setCurrentStep] = useState<'form' | 'list' | 'timeline' | 'checkout' | 'success'>('form');
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [orderNumber, setOrderNumber] = useState<string>('');

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hello! I'm your CymbalMart Party Planner Assistant. I can help curate your shopping list, optimize your budget, or find items for your celebration. What would you like to plan today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actions: [
        { label: '👶 Kids Birthday (15 guests, ₹5k)', actionType: 'add_item', payload: 'preset_kids' },
        { label: '🏢 Corporate Event (50 guests, ₹25k)', actionType: 'add_item', payload: 'preset_corporate' },
        { label: '💍 Outdoor Wedding (100 guests, ₹100k)', actionType: 'add_item', payload: 'preset_wedding' }
      ]
    }
  ]);

  // Real-time calculated budget summary
  const budgetSummary = budgetService.calculateSummary(eventDetails.budget, shoppingList);

  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateEventField = <K extends keyof EventDetails>(field: K, value: EventDetails[K]) => {
    setEventDetails((prev) => ({ ...prev, [field]: value }));
  };

  // Generate shopping plan from details
  const generatePlan = (customDetails?: EventDetails) => {
    const details = customDetails || eventDetails;
    const items = recommendationService.generateRecommendations(details);
    setShoppingList(items);
    setCurrentStep('list');
    showToast(`Generated shopping plan with ${items.length} items for ${details.eventType}!`, 'success');

    // Add assistant follow up message
    const totalCost = items.reduce((s, i) => s + i.totalPrice, 0);
    const budgetDiff = details.budget - totalCost;
    let assistantMsg = `I've generated a customized shopping list with ${items.length} items for your ${details.eventType} (Theme: ${details.theme}, ${details.guestCount} guests). Total cost: ₹${totalCost.toLocaleString('en-IN')}.`;
    
    if (budgetDiff < 0) {
      assistantMsg += ` ⚠️ Note: The plan is currently ₹${Math.abs(budgetDiff).toLocaleString('en-IN')} over your budget. You can click "Optimize Budget" or ask me to make it cheaper!`;
    } else {
      assistantMsg += ` You have ₹${budgetDiff.toLocaleString('en-IN')} remaining in your budget.`;
    }

    setChatMessages((prev) => [
      ...prev,
      {
        id: `chat-${Date.now()}`,
        sender: 'assistant',
        text: assistantMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: budgetDiff < 0 ? [{ label: '⚡ Optimize Budget', actionType: 'optimize_budget' }] : undefined
      }
    ]);
  };

  // Add Product from Catalog
  const addItem = (product: Product, quantity = 1, reason = 'Added from CymbalMart Catalog') => {
    setShoppingList((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                totalPrice: (item.quantity + quantity) * item.unitPrice
              }
            : item
        );
      } else {
        const newItem: ShoppingItem = {
          id: `item-${product.id}-${Date.now()}`,
          productId: product.id,
          name: product.name,
          category: product.category,
          description: product.description,
          quantity,
          unitPrice: product.price,
          totalPrice: quantity * product.price,
          unitLabel: product.unitLabel,
          packSize: product.packSize,
          priority: product.priority,
          reason
        };
        return [...prev, newItem];
      }
    });
    showToast(`Added ${quantity}x "${product.name}" to shopping list.`, 'success');
  };

  // Add Custom Item
  const addCustomItem = (item: { name: string; category: any; unitPrice: number; quantity: number; priority: any; reason?: string }) => {
    const newItem: ShoppingItem = {
      id: `custom-${Date.now()}`,
      productId: `custom-p-${Date.now()}`,
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.quantity * item.unitPrice,
      unitLabel: 'item',
      packSize: 1,
      priority: item.priority,
      reason: item.reason || 'Custom host requirement',
      isCustom: true
    };
    setShoppingList((prev) => [...prev, newItem]);
    showToast(`Added custom item "${item.name}" to shopping list.`, 'success');
  };

  // Update item quantity directly
  const updateItemQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
              totalPrice: quantity * item.unitPrice
            }
          : item
      )
    );
  };

  // Increment quantity
  const incrementQuantity = (id: string, step = 1) => {
    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + step,
              totalPrice: (item.quantity + step) * item.unitPrice
            }
          : item
      )
    );
  };

  // Decrement quantity
  const decrementQuantity = (id: string, step = 1) => {
    setShoppingList((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity - step;
            if (nextQty <= 0) return null;
            return {
              ...item,
              quantity: nextQty,
              totalPrice: nextQty * item.unitPrice
            };
          }
          return item;
        })
        .filter(Boolean) as ShoppingItem[]
    );
  };

  // Remove Item
  const removeItem = (id: string) => {
    const target = shoppingList.find((i) => i.id === id);
    setShoppingList((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      showToast(`Removed "${target.name}" from shopping list.`, 'info');
    }
  };

  // Update Item details
  const updateItem = (id: string, updates: Partial<ShoppingItem>) => {
    setShoppingList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updated = { ...item, ...updates };
          updated.totalPrice = updated.quantity * updated.unitPrice;
          return updated;
        }
        return item;
      })
    );
    showToast('Updated item details.', 'success');
  };

  // Optimize Budget
  const optimizeBudget = () => {
    const result = recommendationService.optimizeForBudget(shoppingList, eventDetails.budget);
    setShoppingList(result.optimizedItems);
    showToast(`Budget optimized! Saved ₹${result.savings.toLocaleString('en-IN')}.`, 'success');
    return {
      savings: result.savings,
      changes: result.changesMade
    };
  };

  // Clear shopping list
  const clearShoppingList = () => {
    setShoppingList([]);
    showToast('Shopping list cleared.', 'info');
  };

  // Reset all to start over
  const resetAll = () => {
    setEventDetails(defaultEventDetails);
    setShoppingList([]);
    setCurrentStep('form');
    setOrderNumber('');
    showToast('Reset party planner for a new event.', 'info');
  };

  // Finalize Order
  const finalizeOrder = () => {
    const code = `CYMBAL-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(code);
    setCurrentStep('success');
  };

  // Intelligent Chatbot Message Handler (Connected with state)
  const sendChatMessage = (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);

    const lower = userText.toLowerCase();

    // Process Assistant Logic
    setTimeout(() => {
      let reply = '';
      let actions: ChatMessage['actions'] = undefined;

      // 1. Cheaper / Optimize
      if (lower.includes('cheaper') || lower.includes('optimize') || lower.includes('save') || lower.includes('reduce')) {
        const { savings, changes } = optimizeBudget();
        if (savings > 0) {
          reply = `I optimized your shopping list and saved ₹${savings.toLocaleString('en-IN')}! Here is what I adjusted:\n• ${changes.slice(0, 3).join('\n• ')}`;
        } else {
          reply = "Your shopping list is already lean and well-optimized for this budget!";
        }
      }
      // 2. Add specific quantity of items: "Add 10 more plates", "Add 5 cups"
      else if (lower.includes('add') && (lower.includes('plate') || lower.includes('cup') || lower.includes('snack') || lower.includes('balloon') || lower.includes('chair'))) {
        const match = lower.match(/add\s+(\d+)\s*(?:more\s+)?([a-z\s]+)/i);
        const qty = match ? parseInt(match[1], 10) : 1;
        const targetKeyword = match ? match[2].trim() : lower.replace('add', '').trim();

        const catalogMatch = productService.searchProducts(targetKeyword)[0] || CYMBALMART_PRODUCTS[0];
        if (catalogMatch) {
          addItem(catalogMatch, qty, `Added via Assistant request`);
          reply = `Added ${qty}x "${catalogMatch.name}" to your list and recalculated the shopping total.`;
        } else {
          reply = `I couldn't find an exact match for "${targetKeyword}", but you can add custom items from the "Add Product" button!`;
        }
      }
      // 3. What am I missing?
      else if (lower.includes('missing') || lower.includes('what else') || lower.includes('recommend')) {
        if (eventDetails.eventType === 'Wedding Reception' || lower.includes('wedding') || lower.includes('outdoor')) {
          reply = `For an outdoor wedding or gathering, make sure you have:
1. Outdoor weather protection (Canopy Tents or Tarps)
2. Adequate comfortable seating & dining tables
3. Romantic ambient lighting (Festoon bistro lights & LED tealights)
4. Hydration stations & sparkling mocktails
5. Sound system with wireless mic for toasts.
Would you like me to check any missing categories?`;
        } else if (eventDetails.eventType === 'Corporate Team Building Event' || lower.includes('corporate')) {
          reply = `For a corporate team building event, essentials include:
1. Reusable name badges & neck lanyards
2. Magnetic whiteboard easel & markers
3. Coffee, tea, and cookies break kit
4. Strategy games & icebreakers bundle
5. 100W speaker & microphone for facilitator announcements.`;
        } else {
          reply = `For a kids celebration, essentials include themed decorations, superhero photo backdrop, juice packs, party favor bags, cake candles & fun party games!`;
        }
      }
      // 4. Budget explanation
      else if (lower.includes('budget') || lower.includes('total') || lower.includes('cost')) {
        const total = shoppingList.reduce((s, i) => s + i.totalPrice, 0);
        const remaining = eventDetails.budget - total;
        reply = `Your planned budget is ₹${eventDetails.budget.toLocaleString('en-IN')}. The current shopping total is ₹${total.toLocaleString('en-IN')}. ${
          remaining >= 0
            ? `You have ₹${remaining.toLocaleString('en-IN')} remaining (${budgetSummary.percentageUsed}% used).`
            : `You are over budget by ₹${Math.abs(remaining).toLocaleString('en-IN')} (${budgetSummary.percentageUsed}% used). I can optimize it if you like!`
        }`;
        if (remaining < 0) {
          actions = [{ label: '⚡ Optimize Budget', actionType: 'optimize_budget' }];
        }
      }
      // 5. Preset switches
      else if (lower.includes('kids') || lower.includes('birthday')) {
        setEventDetails({
          eventType: "Children's Birthday Party",
          theme: 'Superhero',
          guestCount: 15,
          budget: 5000,
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          specialRequests: ''
        });
        generatePlan({
          eventType: "Children's Birthday Party",
          theme: 'Superhero',
          guestCount: 15,
          budget: 5000,
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          specialRequests: ''
        });
        reply = "I've configured a Children's Birthday Party for 15 guests with Superhero theme (Budget: ₹5,000) and generated your shopping list!";
      } else {
        reply = `I can help update your party shopping list, add/remove items, adjust quantities, or optimize your budget of ₹${eventDetails.budget.toLocaleString('en-IN')}. Try asking "Make it cheaper", "Add 10 plates", or "What am I missing?".`;
      }

      setChatMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          sender: 'assistant',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions
        }
      ]);
    }, 400);
  };

  // Voice Command Executor
  const executeVoiceCommand = (rawText: string): string => {
    const cmd = parseVoiceCommand(rawText);

    switch (cmd.type) {
      case 'OPTIMIZE_BUDGET': {
        const { savings } = optimizeBudget();
        return `Optimized budget! Saved ₹${savings.toLocaleString('en-IN')}.`;
      }
      case 'FINALIZE': {
        if (shoppingList.length === 0) {
          return 'Your shopping list is currently empty. Please generate or add items first.';
        }
        setCurrentStep('checkout');
        return 'Navigating to Final Plan review.';
      }
      case 'SHOW_TOTAL': {
        const total = shoppingList.reduce((s, i) => s + i.totalPrice, 0);
        return `Shopping total is ₹${total.toLocaleString('en-IN')} with ₹${(eventDetails.budget - total).toLocaleString('en-IN')} remaining.`;
      }
      case 'SET_BUDGET': {
        if (cmd.payload?.budget) {
          updateEventField('budget', cmd.payload.budget);
          return `Budget updated to ₹${cmd.payload.budget.toLocaleString('en-IN')}.`;
        }
        break;
      }
      case 'SET_GUESTS': {
        if (cmd.payload?.guests) {
          updateEventField('guestCount', cmd.payload.guests);
          if (currentStep === 'list') {
            generatePlan({ ...eventDetails, guestCount: cmd.payload.guests });
          }
          return `Updated guest count to ${cmd.payload.guests}.`;
        }
        break;
      }
      case 'SET_THEME': {
        if (cmd.payload?.theme) {
          updateEventField('theme', cmd.payload.theme);
          return `Theme set to "${cmd.payload.theme}".`;
        }
        break;
      }
      case 'CREATE_EVENT': {
        if (cmd.payload?.guests) {
          const type = (cmd.payload.eventType || "Birthday") as EventType;
          const newDetails = {
            ...eventDetails,
            eventType: type,
            guestCount: cmd.payload.guests
          };
          setEventDetails(newDetails);
          generatePlan(newDetails);
          return `Created plan for ${type} with ${cmd.payload.guests} guests!`;
        }
        break;
      }
      case 'INCREASE_QTY': {
        if (cmd.payload?.itemName) {
          const matches = productService.searchProducts(cmd.payload.itemName);
          const found = matches[0] || CYMBALMART_PRODUCTS[0];
          addItem(found, cmd.payload.quantity || 1, 'Added via voice control');
          return `Added ${cmd.payload.quantity || 1}x ${found.name}.`;
        }
        break;
      }
      case 'ADD_ITEM': {
        if (cmd.payload?.itemName) {
          const matches = productService.searchProducts(cmd.payload.itemName);
          const found = matches[0];
          if (found) {
            addItem(found, 1, 'Added via voice control');
            return `Added ${found.name} to shopping list.`;
          } else {
            return `Could not find product "${cmd.payload.itemName}" in catalog.`;
          }
        }
        break;
      }
      case 'REMOVE_ITEM': {
        if (cmd.payload?.itemName) {
          const search = cmd.payload.itemName.toLowerCase();
          const item = shoppingList.find((i) => i.name.toLowerCase().includes(search));
          if (item) {
            removeItem(item.id);
            return `Removed ${item.name} from list.`;
          } else {
            return `No item matching "${cmd.payload.itemName}" found in your current list.`;
          }
        }
        break;
      }
      case 'RESET': {
        resetAll();
        return 'Reset party planner for a new event.';
      }
      default:
        break;
    }

    return cmd.feedbackMessage;
  };

  return (
    <AppContext.Provider
      value={{
        eventDetails,
        setEventDetails,
        updateEventField,
        shoppingList,
        budgetSummary,
        currentStep,
        setCurrentStep,
        generatePlan,
        addItem,
        addCustomItem,
        updateItemQuantity,
        incrementQuantity,
        decrementQuantity,
        removeItem,
        updateItem,
        optimizeBudget,
        clearShoppingList,
        resetAll,
        chatMessages,
        isChatOpen,
        setIsChatOpen,
        sendChatMessage,
        isVoiceModalOpen,
        setIsVoiceModalOpen,
        executeVoiceCommand,
        toasts,
        showToast,
        removeToast,
        orderNumber,
        finalizeOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
