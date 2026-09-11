export type EventType =
  | "Birthday"
  | "Children's Birthday Party"
  | "Corporate Team Building Event"
  | "Wedding Reception"
  | "Baby Shower"
  | "Anniversary"
  | "Graduation Party"
  | "Housewarming"
  | "Custom Event";

export type ProductCategory =
  | "Food & Beverages"
  | "Decorations"
  | "Tableware"
  | "Party Supplies"
  | "Seating & Furniture"
  | "Lighting"
  | "Entertainment"
  | "Gifts & Favors"
  | "Cleaning Supplies"
  | "Weather Protection"
  | "Presentation Supplies"
  | "Miscellaneous";

export type PriorityLevel = "High" | "Medium" | "Low";

export interface EventDetails {
  eventType: EventType;
  theme: string;
  guestCount: number;
  budget: number;
  date: string;
  specialRequests: string;
  dietaryPreferences?: string[];
  colorPalette?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number; // Unit price in INR (₹)
  packSize: number; // E.g. 1 unit, 10-pack, 24-pack, etc.
  unitLabel: string; // E.g. "pack of 24", "piece", "box", "set of 10"
  tags: string[];
  supportedEvents: EventType[];
  themes: string[]; // Suitable themes
  priority: PriorityLevel;
  imageUrl?: string;
  isPerGuestItem?: boolean;
  guestsPerPack?: number; // How many guests 1 pack serves
  isOptional?: boolean;
  valueAlternativeId?: string; // ID of cheaper alternative
  premiumTier?: boolean;
}

export interface ShoppingItem {
  id: string;
  productId: string;
  name: string;
  category: ProductCategory;
  description?: string;
  quantity: number;
  unitPrice: number; // INR
  totalPrice: number; // quantity * unitPrice
  unitLabel: string;
  packSize: number;
  priority: PriorityLevel;
  reason: string;
  isCustom?: boolean;
}

export type BudgetStatus = "within" | "close" | "over";

export interface BudgetSummary {
  plannedBudget: number;
  shoppingTotal: number;
  remainingBudget: number;
  percentageUsed: number;
  status: BudgetStatus;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  actions?: {
    label: string;
    actionType: "optimize_budget" | "add_item" | "remove_item" | "change_theme" | "finalize";
    payload?: any;
  }[];
}

export type VoiceStateStatus = "ready" | "listening" | "processing" | "completed" | "error";

export interface VoiceState {
  status: VoiceStateStatus;
  transcript: string;
  error?: string;
  lastCommand?: string;
}

export interface CategorySummary {
  category: ProductCategory;
  itemCount: number;
  totalCost: number;
  percentage: number;
}

export interface ChecklistItem {
  id: string;
  phase: '1-2 Weeks Before' | '2-3 Days Before' | 'Day Before' | 'Day of Event';
  task: string;
  completed: boolean;
  category?: ProductCategory;
}

