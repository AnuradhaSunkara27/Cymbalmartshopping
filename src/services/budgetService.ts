import { BudgetStatus, BudgetSummary, ShoppingItem } from '../types';

export const budgetService = {
  calculateSummary(plannedBudget: number, items: ShoppingItem[]): BudgetSummary {
    const shoppingTotal = items.reduce((sum, item) => sum + (item.totalPrice || item.quantity * item.unitPrice), 0);
    const remainingBudget = plannedBudget - shoppingTotal;
    const percentageUsed = plannedBudget > 0 ? Math.round((shoppingTotal / plannedBudget) * 100) : 0;

    let status: BudgetStatus = 'within';
    if (shoppingTotal > plannedBudget) {
      status = 'over';
    } else if (percentageUsed >= 85) {
      status = 'close';
    } else {
      status = 'within';
    }

    return {
      plannedBudget,
      shoppingTotal,
      remainingBudget,
      percentageUsed,
      status
    };
  },

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  },

  getCategoryBreakdown(items: ShoppingItem[]) {
    const total = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const categoryMap: Record<string, { itemCount: number; totalCost: number }> = {};

    items.forEach((item) => {
      if (!categoryMap[item.category]) {
        categoryMap[item.category] = { itemCount: 0, totalCost: 0 };
      }
      categoryMap[item.category].itemCount += item.quantity;
      categoryMap[item.category].totalCost += item.totalPrice;
    });

    return Object.entries(categoryMap)
      .map(([category, data]) => ({
        category: category as any,
        itemCount: data.itemCount,
        totalCost: data.totalCost,
        percentage: total > 0 ? Math.round((data.totalCost / total) * 100) : 0
      }))
      .sort((a, b) => b.totalCost - a.totalCost);
  },

  generateCSV(eventDetails: any, items: ShoppingItem[], budgetSummary: any): string {
    let csv = 'CymbalMart Party Planner - Shopping Plan\n';
    csv += `Event,${eventDetails.eventType}\n`;
    csv += `Theme,${eventDetails.theme}\n`;
    csv += `Guests,${eventDetails.guestCount}\n`;
    csv += `Date,${eventDetails.date}\n`;
    csv += `Planned Budget,Rs. ${budgetSummary.plannedBudget}\n`;
    csv += `Shopping Total,Rs. ${budgetSummary.shoppingTotal}\n`;
    csv += `Remaining Budget,Rs. ${budgetSummary.remainingBudget}\n\n`;

    csv += 'Product Name,Category,Quantity,Pack Size,Unit Price (INR),Total (INR),Priority,Recommendation Reason\n';
    items.forEach((i) => {
      const cleanName = `"${i.name.replace(/"/g, '""')}"`;
      const cleanReason = `"${(i.reason || '').replace(/"/g, '""')}"`;
      csv += `${cleanName},${i.category},${i.quantity},${i.unitLabel || 'unit'},${i.unitPrice},${i.totalPrice},${i.priority},${cleanReason}\n`;
    });

    return csv;
  }
};

