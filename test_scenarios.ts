// Automated test verification script for CymbalMart Party Planner Shopping Agent
import { recommendationService } from './src/services/recommendationService';
import { budgetService } from './src/services/budgetService';
import { parseVoiceCommand } from './src/services/voiceService';
import { productService } from './src/services/productService';
import { EventDetails } from './src/types';

console.log('====================================');
console.log('RUNNING COMPREHENSIVE CYMBALMART TESTS');
console.log('====================================\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition: boolean, message: string) {
  totalTests++;
  if (condition) {
    console.log(`✅ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`❌ FAIL: ${message}`);
  }
}

// TEST 1: Product Catalog Integrity
const products = productService.getAllProducts();
assert(products.length >= 40, `Product catalog has ${products.length} products (expected >= 40)`);
assert(products.every(p => p.price > 0), 'All products have valid positive prices in INR');
assert(products.every(p => p.category && p.name), 'All products have categories and names');

// TEST 2: Scenario A - Children's Birthday Party (15 guests, Superhero, ₹5,000)
const kidsEvent: EventDetails = {
  eventType: "Children's Birthday Party",
  theme: "Superhero",
  guestCount: 15,
  budget: 5000,
  date: "2026-09-15",
  specialRequests: "Include superhero games, party favors, and snacks"
};
const kidsItems = recommendationService.generateRecommendations(kidsEvent);
const kidsSummary = budgetService.calculateSummary(kidsEvent.budget, kidsItems);

assert(kidsItems.length > 5, `Kids Birthday generated ${kidsItems.length} items`);
assert(kidsItems.some(i => i.name.toLowerCase().includes('superhero') || i.category === 'Decorations'), 'Includes superhero themed items/decorations');
assert(kidsItems.some(i => i.name.toLowerCase().includes('juice') || i.category === 'Food & Beverages'), 'Includes kid-appropriate juice/snacks');
assert(kidsItems.some(i => i.name.toLowerCase().includes('favor') || i.category === 'Gifts & Favors'), 'Includes kids party favors');
assert(!kidsItems.some(i => i.name.toLowerCase().includes('whiteboard') || i.name.toLowerCase().includes('lanyard')), 'Does NOT include corporate presentation items');
console.log(`Scenario A Total: ₹${kidsSummary.shoppingTotal}, Budget: ₹${kidsSummary.plannedBudget}, Status: ${kidsSummary.status}`);

// TEST 3: Scenario B - Corporate Team Building (50 guests, Professional, ₹25,000)
const corpEvent: EventDetails = {
  eventType: "Corporate Team Building Event",
  theme: "Professional",
  guestCount: 50,
  budget: 25000,
  date: "2026-09-20",
  specialRequests: "Include name badges, whiteboard presentation kit, coffee & tea breaks"
};
const corpItems = recommendationService.generateRecommendations(corpEvent);
const corpSummary = budgetService.calculateSummary(corpEvent.budget, corpItems);

assert(corpItems.length > 8, `Corporate Event generated ${corpItems.length} items`);
assert(corpItems.some(i => i.name.toLowerCase().includes('lanyard') || i.name.toLowerCase().includes('badge')), 'Includes name badges / lanyards');
assert(corpItems.some(i => i.name.toLowerCase().includes('coffee') || i.name.toLowerCase().includes('tea')), 'Includes corporate coffee/tea break kit');
assert(corpItems.some(i => i.name.toLowerCase().includes('whiteboard')), 'Includes whiteboard presentation easel');
assert(!corpItems.some(i => i.name.toLowerCase().includes('superhero')), 'Does NOT include kids superhero items');
console.log(`Scenario B Total: ₹${corpSummary.shoppingTotal}, Budget: ₹${corpSummary.plannedBudget}, Status: ${corpSummary.status}`);

// TEST 4: Scenario C - Wedding Reception (100 guests, Garden/Outdoor, ₹100,000)
const weddingEvent: EventDetails = {
  eventType: "Wedding Reception",
  theme: "Garden / Outdoor",
  guestCount: 100,
  budget: 100000,
  date: "2026-10-10",
  specialRequests: "Outdoor marquee canopy tents, garden seating, romantic bistro lighting & rain backup"
};
const weddingItems = recommendationService.generateRecommendations(weddingEvent);
const weddingSummary = budgetService.calculateSummary(weddingEvent.budget, weddingItems);

assert(weddingItems.length > 8, `Wedding Reception generated ${weddingItems.length} items`);
assert(weddingItems.some(i => i.name.toLowerCase().includes('tent') || i.name.toLowerCase().includes('canopy') || i.category === 'Weather Protection'), 'Includes outdoor canopy tent / weather protection');
assert(weddingItems.some(i => i.name.toLowerCase().includes('chair') || i.category === 'Seating & Furniture'), 'Includes seating for 100 guests');
assert(weddingItems.some(i => i.name.toLowerCase().includes('light') || i.name.toLowerCase().includes('bistro') || i.category === 'Lighting'), 'Includes romantic outdoor lighting');
console.log('Wedding Items:', weddingItems.map(i => `${i.name} (${i.category})`));
assert(weddingItems.some(i => i.name.toLowerCase().includes('favor') || i.name.toLowerCase().includes('organza') || i.category === 'Gifts & Favors'), 'Includes wedding favors');
console.log(`Scenario C Total: ₹${weddingSummary.shoppingTotal}, Budget: ₹${weddingSummary.plannedBudget}, Status: ${weddingSummary.status}`);

// TEST 5: Budget Stress Test & Optimizer
const overBudgetEvent: EventDetails = {
  eventType: "Corporate Team Building Event",
  theme: "Professional",
  guestCount: 50,
  budget: 5000, // Deliberately tight budget for 50 guests
  date: "2026-09-25",
  specialRequests: ""
};
const rawItems = recommendationService.generateRecommendations({ ...overBudgetEvent, budget: 100000 }); // unconstrained
const unconstrainedTotal = rawItems.reduce((s, i) => s + i.totalPrice, 0);
const optResult = recommendationService.optimizeForBudget(rawItems, 5000);
const optTotal = optResult.optimizedItems.reduce((s, i) => s + i.totalPrice, 0);

assert(unconstrainedTotal > 5000, `Raw total (₹${unconstrainedTotal}) exceeds ₹5000`);
assert(optResult.savings > 0, `Budget optimizer saved ₹${optResult.savings}`);
assert(optResult.changesMade.length > 0, `Optimizer reported ${optResult.changesMade.length} adjustments`);
console.log(`Optimization: Reduced from ₹${unconstrainedTotal} to ₹${optTotal} (Saved ₹${optResult.savings})`);

// TEST 6: Voice Command Parser
const cmd1 = parseVoiceCommand("Set budget to 15000");
assert(cmd1.type === 'SET_BUDGET' && cmd1.payload?.budget === 15000, 'Voice parsed SET_BUDGET correctly');

const cmd2 = parseVoiceCommand("Make the shopping list cheaper");
assert(cmd2.type === 'OPTIMIZE_BUDGET', 'Voice parsed OPTIMIZE_BUDGET correctly');

const cmd3 = parseVoiceCommand("Add 10 more plates");
assert(cmd3.type === 'INCREASE_QTY' && cmd3.payload?.quantity === 10, 'Voice parsed INCREASE_QTY with count 10');

const cmd4 = parseVoiceCommand("Remove the balloons");
assert(cmd4.type === 'REMOVE_ITEM' && (cmd4.payload?.itemName || '').includes('balloon'), 'Voice parsed REMOVE_ITEM correctly');

const cmd5 = parseVoiceCommand("Finalize my shopping list");
assert(cmd5.type === 'FINALIZE', 'Voice parsed FINALIZE correctly');

console.log('\n====================================');
console.log(`TEST SUMMARY: ${passedTests} / ${totalTests} TESTS PASSED`);
console.log('====================================');
