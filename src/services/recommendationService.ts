import { CYMBALMART_PRODUCTS } from '../data/products';
import { EventDetails, ShoppingItem, Product, PriorityLevel } from '../types';

export interface OptimizationResult {
  optimizedItems: ShoppingItem[];
  savings: number;
  changesMade: string[];
}

export const recommendationService = {
  generateRecommendations(event: EventDetails): ShoppingItem[] {
    const { eventType, theme, guestCount, budget, specialRequests } = event;
    const lowerTheme = theme.toLowerCase();
    const lowerSpecial = specialRequests.toLowerCase();
    const isOutdoor =
      lowerSpecial.includes('outdoor') ||
      lowerSpecial.includes('garden') ||
      lowerSpecial.includes('lawn') ||
      lowerTheme.includes('garden') ||
      lowerTheme.includes('outdoor') ||
      lowerTheme.includes('beach') ||
      lowerTheme.includes('tropical');

    const isEcoFriendly =
      lowerSpecial.includes('eco') ||
      lowerSpecial.includes('biodegradable') ||
      lowerSpecial.includes('green') ||
      lowerTheme.includes('nature') ||
      lowerTheme.includes('rustic');

    const recommendations: ShoppingItem[] = [];

    // Helper to calculate pack quantity for per-guest items
    const calcQty = (guestsPerPack: number = 10, bufferPercent: number = 0.1): number => {
      const target = Math.ceil(guestCount * (1 + bufferPercent));
      return Math.max(1, Math.ceil(target / guestsPerPack));
    };

    // Helper to add item
    const addItem = (product: Product, quantity: number, reason: string, customPriority?: PriorityLevel) => {
      // Check if already added
      const existing = recommendations.find((r) => r.productId === product.id);
      if (existing) {
        existing.quantity += quantity;
        existing.totalPrice = existing.quantity * existing.unitPrice;
        return;
      }

      recommendations.push({
        id: `item-${product.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        productId: product.id,
        name: product.name,
        category: product.category,
        description: product.description,
        quantity,
        unitPrice: product.price,
        totalPrice: quantity * product.price,
        unitLabel: product.unitLabel,
        packSize: product.packSize,
        priority: customPriority || product.priority,
        reason
      });
    };

    // 1. SCENARIO SPECIFIC LOGIC
    if (eventType === "Children's Birthday Party" || (eventType === 'Birthday' && lowerTheme.includes('superhero'))) {
      // --- Kids / Superhero Birthday ---
      // Tableware
      const superheroPlate = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-01') || CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-02')!;
      addItem(superheroPlate, calcQty(18, 0.15), `Sized for ${guestCount} kids with themed superhero design`);

      const superheroCup = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-05') || CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-07')!;
      addItem(superheroCup, calcQty(18, 0.15), `Kid-safe spill resistant cups for ${guestCount} guests`);

      const cutlery = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-04')!;
      addItem(cutlery, calcQty(20), `Smooth wooden splinter-free spoons & forks`);

      const napkins = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-08')!;
      addItem(napkins, calcQty(30), `Essential 3-ply napkins for cake and snacks`);

      // Food & Beverages
      const juice = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-03')!;
      addItem(juice, calcQty(15, 0.2), `Kid-friendly 100% pure fruit juice packs with straws`);

      const snackPlatter = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-01')!;
      addItem(snackPlatter, calcQty(10), `Finger snacks and finger foods platter`);

      const cupcakes = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-06')!;
      addItem(cupcakes, calcQty(10), `Assorted frosted mini cupcakes for cake cutting`);

      const water = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-05')!;
      addItem(water, calcQty(12), `Hydration water bottles`);

      // Decorations
      const backdrop = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-01')!;
      addItem(backdrop, 1, `Superhero city backdrop for hero photo ops`);

      const balloonGarland = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-02')!;
      addItem(balloonGarland, 1, `DIY 120-piece balloon arch kit for entrance/cake table`);

      // Party Supplies & Games
      const cakeCandles = CYMBALMART_PRODUCTS.find((p) => p.id === 'ps-01')!;
      addItem(cakeCandles, 1, `Celebration musical sparkler & number candles`);

      const partyBlowers = CYMBALMART_PRODUCTS.find((p) => p.id === 'ps-03')!;
      addItem(partyBlowers, calcQty(24), `Whistles & novelty superhero eyewear for kids`);

      const kidsGames = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-01')!;
      addItem(kidsGames, 1, `Action obstacle course & party games bundle`);

      // Gifts / Favors
      const favors = CYMBALMART_PRODUCTS.find((p) => p.id === 'gf-01')!;
      addItem(favors, calcQty(15), `Superhero goodie favor bags with wristbands & masks`);

      // Cleaning
      const trashBags = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-01')!;
      addItem(trashBags, 1, `Heavy-duty cleanup trash bags`);

      const sanitizerWipes = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-03')!;
      addItem(sanitizerWipes, 1, `Quick spill cleanup wipes & paper towels`);

    } else if (eventType === 'Corporate Team Building Event') {
      // --- Corporate Team Building ---
      // Presentation & Office
      const lanyards = CYMBALMART_PRODUCTS.find((p) => p.id === 'pr-02')!;
      addItem(lanyards, calcQty(50), `Clear clip name badges & neck lanyards for ${guestCount} attendees`);

      const whiteboard = CYMBALMART_PRODUCTS.find((p) => p.id === 'pr-01')!;
      addItem(whiteboard, 1, `Easel whiteboard stand for team presentations & brainstorming`);

      const clicker = CYMBALMART_PRODUCTS.find((p) => p.id === 'pr-03')!;
      addItem(clicker, 1, `Wireless presentation slide clicker for facilitators`);

      // Food & Beverages
      const coffeeBreak = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-07')!;
      addItem(coffeeBreak, calcQty(25), `Executive tea, gourmet coffee & artisan cookie break station`);

      const snackPlatter = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-01')!;
      addItem(snackPlatter, calcQty(10), `Assorted savory finger foods & gourmet rolls`);

      const coolers = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-04')!;
      addItem(coolers, calcQty(12), `Sparkling fruit mocktails & refreshing beverages`);

      const water = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-05')!;
      addItem(water, calcQty(12), `Spring mineral water bottles for all tables`);

      // Tableware
      const plates = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-02')!;
      addItem(plates, calcQty(22), `Biodegradable heavy-duty bagasse dinner plates`);

      const cutlery = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-04')!;
      addItem(cutlery, calcQty(20), `Eco-friendly wooden cutlery set`);

      const drinkware = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-06')!;
      addItem(drinkware, calcQty(14), `Stemless acrylic beverage tumblers`);

      const napkins = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-08')!;
      addItem(napkins, calcQty(30), `Embossed 3-ply table napkins`);

      // Decor & Ambiance
      const banner = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-04')!;
      addItem(banner, 1, `Corporate modern welcome banner & table runner accents`);

      // Entertainment & Activities
      const triviaGames = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-02')!;
      addItem(triviaGames, 1, `Team building strategy & icebreaker challenges kit`);

      const soundSystem = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-03')!;
      addItem(soundSystem, 1, `100W speaker with wireless mic for announcements & music`);

      // Seating & Furniture
      const chairs = CYMBALMART_PRODUCTS.find((p) => p.id === 'st-01')!;
      const chairQty = Math.ceil(guestCount / 4);
      addItem(chairs, chairQty, `Banquet folding chairs for ${guestCount} attendees`);

      const tables = CYMBALMART_PRODUCTS.find((p) => p.id === 'st-03')!;
      const tableQty = Math.max(2, Math.ceil(guestCount / 10));
      addItem(tables, tableQty, `Collapsible utility tables for group work & catering`);

      // Gifts / Swag
      const swagBoxes = CYMBALMART_PRODUCTS.find((p) => p.id === 'gf-02')!;
      addItem(swagBoxes, calcQty(25), `Executive eco kraft swag gift boxes with bamboo pens`);

      // Cleaning
      const sanitizers = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-02')!;
      addItem(sanitizers, 1, `Hygiene hand sanitizer pump stations`);

      const trashBags = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-01')!;
      addItem(trashBags, calcQty(25), `Heavy-duty disposal trash bags`);

    } else if (eventType === 'Wedding Reception' || isOutdoor) {
      // --- Wedding Reception / Outdoor Event ---
      // Seating & Furniture
      const gardenChairs = CYMBALMART_PRODUCTS.find((p) => p.id === 'st-02') || CYMBALMART_PRODUCTS.find((p) => p.id === 'st-01')!;
      const chairQty = Math.ceil(guestCount / 4);
      addItem(gardenChairs, chairQty, `Elegant white resin chairs for ${guestCount} ceremony & reception guests`);

      const tables = CYMBALMART_PRODUCTS.find((p) => p.id === 'st-03')!;
      const tableQty = Math.max(3, Math.ceil(guestCount / 8));
      addItem(tables, tableQty, `6ft banquet & dining tables`);

      // Weather Protection
      const marqueeTent = CYMBALMART_PRODUCTS.find((p) => p.id === 'wp-01')!;
      const tentQty = Math.max(1, Math.ceil(guestCount / 35));
      addItem(marqueeTent, tentQty, `10x20ft waterproof UV shade marquee tents`);

      const backupTarp = CYMBALMART_PRODUCTS.find((p) => p.id === 'wp-02')!;
      addItem(backupTarp, 1, `Reinforced rain protection & ground cover backup`);

      // Lighting & Decor
      const bistroLights = CYMBALMART_PRODUCTS.find((p) => p.id === 'lt-01')!;
      const lightQty = Math.max(2, Math.ceil(guestCount / 30));
      addItem(bistroLights, lightQty, `Warm vintage Edison bistro string lights for evening ambient glow`);

      const floralGarland = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-05')!;
      addItem(floralGarland, Math.max(1, Math.ceil(tableQty / 2)), `Silk botanical floral garlands & eucalyptus centerpieces`);

      const tealights = CYMBALMART_PRODUCTS.find((p) => p.id === 'lt-04')!;
      addItem(tealights, calcQty(24), `Flameless warm LED tealights for table decor`);

      // Tableware
      const luxuryPlates = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-03') || CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-02')!;
      addItem(luxuryPlates, calcQty(18), `Gold rim elegance dinner plates for ${guestCount} guests`);

      const woodenCutlery = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-04')!;
      addItem(woodenCutlery, calcQty(20), `Eco wooden cutlery set`);

      const tumblers = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-06')!;
      addItem(tumblers, calcQty(14), `Stemless crystal-look shatterproof acrylic drinkware`);

      const napkins = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-08')!;
      addItem(napkins, calcQty(30), `3-ply embossed soft table napkins`);

      // Food & Beverages
      const charcuterie = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-08') || CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-01')!;
      addItem(charcuterie, calcQty(15), `Deluxe artisanal cheese & charcuterie tasting boards`);

      const snackPlatters = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-01')!;
      addItem(snackPlatters, calcQty(10), `Assorted gourmet savory finger appetizers`);

      const mocktails = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-04')!;
      addItem(mocktails, calcQty(10), `Sparkling fruit coolers & mocktail cans`);

      const water = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-05')!;
      addItem(water, calcQty(12), `Chilled mineral spring water bottles`);

      // Entertainment
      const speaker = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-03')!;
      addItem(speaker, 1, `100W sound system with wireless mic for toasts and music`);

      const lawnJenga = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-05')!;
      addItem(lawnJenga, 1, `Giant lawn tumbling tower for guest outdoor mingling`);

      // Favors & Gifts
      const weddingFavors = CYMBALMART_PRODUCTS.find((p) => p.id === 'gf-03')!;
      addItem(weddingFavors, calcQty(50), `Silver organza keepsake favor gift pouches for wedding guests`, 'High');

      // Cleaning
      const trashBags = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-01')!;
      addItem(trashBags, calcQty(25), `Heavy-duty disposal trash bags`);

      const sanitizerWipes = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-03')!;
      addItem(sanitizerWipes, 2, `Multi-surface cleanup wipes & towels`);

    } else {
      // --- General Celebrations (Birthday, Baby Shower, Anniversary, Housewarming, Custom) ---
      // Tableware
      const plates = isEcoFriendly
        ? CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-02')!
        : CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-02')!;
      addItem(plates, calcQty(22), `High quality dinner plates for ${guestCount} guests`);

      const cups = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-07')!;
      addItem(cups, calcQty(35), `Beverage cups for hot and cold refreshments`);

      const cutlery = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-04')!;
      addItem(cutlery, calcQty(20), `Wooden cutlery pack`);

      const napkins = CYMBALMART_PRODUCTS.find((p) => p.id === 'tw-08')!;
      addItem(napkins, calcQty(30), `Soft 3-ply napkins`);

      // Food & Beverages
      const snacks = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-01')!;
      addItem(snacks, calcQty(10), `Assorted party snack platters`);

      const water = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-05')!;
      addItem(water, calcQty(12), `Packaged drinking water bottles`);

      const mocktails = CYMBALMART_PRODUCTS.find((p) => p.id === 'fb-04')!;
      addItem(mocktails, calcQty(12), `Sparkling beverage coolers`);

      // Decor
      if (lowerTheme.includes('tropical')) {
        const tropicalDecor = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-07')!;
        addItem(tropicalDecor, 1, `Tropical palm leaves & Hawaiian luau table decor`);
      } else {
        const balloonArch = CYMBALMART_PRODUCTS.find((p) => p.id === 'dec-02')!;
        addItem(balloonArch, 1, `Festive balloon garland kit for entrance/focal point`);
      }

      // Party Supplies & Sound
      const speaker = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-04') || CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-03')!;
      addItem(speaker, 1, `Bluetooth party speaker for music`);

      const poppers = CYMBALMART_PRODUCTS.find((p) => p.id === 'ps-02')!;
      addItem(poppers, 1, `Confetti party poppers for celebration moments`);

      // Cleaning
      const trash = CYMBALMART_PRODUCTS.find((p) => p.id === 'cl-01')!;
      addItem(trash, 1, `Heavy-duty garbage bags`);
    }

    // 2. EXTRA SPECIAL REQUESTS PARSING
    if (lowerSpecial.includes('photo') || lowerSpecial.includes('selfie')) {
      const photobooth = CYMBALMART_PRODUCTS.find((p) => p.id === 'ps-04');
      if (photobooth) addItem(photobooth, 1, `Photo booth prop sticks matching special request`);
    }

    if (lowerSpecial.includes('music') || lowerSpecial.includes('karaoke') || lowerSpecial.includes('dj')) {
      const speaker = CYMBALMART_PRODUCTS.find((p) => p.id === 'ent-03');
      if (speaker) addItem(speaker, 1, `High power Bluetooth speaker & mic for music`, 'High');
    }

    if ((lowerSpecial.includes('rain') || lowerSpecial.includes('umbrella')) && !recommendations.some((r) => r.productId === 'wp-04')) {
      const umbrellas = CYMBALMART_PRODUCTS.find((p) => p.id === 'wp-04');
      if (umbrellas) addItem(umbrellas, 1, `Clear dome umbrellas for rain backup`);
    }

    // Check if initial generation is wildly over budget, if so auto-apply basic adjustment
    const total = recommendations.reduce((sum, item) => sum + item.totalPrice, 0);
    if (budget > 0 && total > budget * 1.5) {
      const optimized = this.optimizeForBudget(recommendations, budget);
      return optimized.optimizedItems;
    }

    return recommendations;
  },

  optimizeForBudget(items: ShoppingItem[], budget: number): OptimizationResult {
    let currentItems: ShoppingItem[] = items.map((item) => ({ ...item }));
    const changesMade: string[] = [];
    const initialCost = currentItems.reduce((sum, item) => sum + item.totalPrice, 0);

    const calcTotal = () => currentItems.reduce((sum, item) => sum + item.totalPrice, 0);

    if (calcTotal() <= budget) {
      return {
        optimizedItems: currentItems,
        savings: 0,
        changesMade: ['Shopping plan is already within budget!']
      };
    }

    // Strategy 1: Replace Premium / High-Cost items with Value Alternatives
    for (let i = 0; i < currentItems.length; i++) {
      if (calcTotal() <= budget) break;

      const item = currentItems[i];
      const product = CYMBALMART_PRODUCTS.find((p) => p.id === item.productId);
      if (product?.valueAlternativeId) {
        const altProduct = CYMBALMART_PRODUCTS.find((p) => p.id === product.valueAlternativeId);
        if (altProduct && altProduct.price < product.price) {
          const oldName = item.name;
          const oldTotal = item.totalPrice;
          
          item.productId = altProduct.id;
          item.name = altProduct.name;
          item.unitPrice = altProduct.price;
          item.unitLabel = altProduct.unitLabel;
          item.packSize = altProduct.packSize;
          item.totalPrice = item.quantity * altProduct.price;
          item.reason = `Swapped to budget-friendly alternative (saved ₹${oldTotal - item.totalPrice})`;

          changesMade.push(`Replaced "${oldName}" with value alternative "${altProduct.name}"`);
        }
      }
    }

    // Strategy 2: Reduce quantities of items with quantity > 1 (excluding mandatory single items)
    if (calcTotal() > budget) {
      for (const item of currentItems) {
        if (calcTotal() <= budget) break;

        if (item.priority !== 'High' && item.quantity > 1) {
          const reducedQty = Math.max(1, Math.floor(item.quantity * 0.7));
          if (reducedQty < item.quantity) {
            const diff = item.quantity - reducedQty;
            item.quantity = reducedQty;
            item.totalPrice = item.quantity * item.unitPrice;
            changesMade.push(`Reduced quantity of "${item.name}" by ${diff}`);
          }
        }
      }
    }

    // Strategy 3: Remove optional Low Priority and Medium Priority non-essentials
    if (calcTotal() > budget) {
      const essentialItems: ShoppingItem[] = [];
      for (const item of currentItems) {
        if (calcTotal() <= budget) {
          essentialItems.push(item);
          continue;
        }

        if (item.priority === 'Low') {
          changesMade.push(`Removed optional item "${item.name}"`);
          continue; // skip adding to essentialItems
        } else if (item.priority === 'Medium' && calcTotal() > budget * 1.1) {
          changesMade.push(`Removed non-essential item "${item.name}"`);
          continue;
        }
        essentialItems.push(item);
      }
      currentItems = essentialItems;
    }

    // Strategy 4: If still over budget, gently trim high priority quantities down to minimum safe margins
    if (calcTotal() > budget) {
      for (const item of currentItems) {
        if (calcTotal() <= budget) break;
        if (item.quantity > 1) {
          const minQty = Math.max(1, Math.ceil(item.quantity * 0.75));
          if (minQty < item.quantity) {
            item.quantity = minQty;
            item.totalPrice = item.quantity * item.unitPrice;
            changesMade.push(`Optimized pack quantity for "${item.name}"`);
          }
        }
      }
    }

    const finalCost = calcTotal();
    const savings = Math.max(0, initialCost - finalCost);

    if (changesMade.length === 0) {
      changesMade.push('Analyzed items and confirmed minimal viable list structure.');
    }

    return {
      optimizedItems: currentItems,
      savings,
      changesMade
    };
  }
};
