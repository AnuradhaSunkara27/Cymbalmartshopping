import { CYMBALMART_PRODUCTS } from '../data/products';
import { Product, ProductCategory, EventType } from '../types';

export const productService = {
  getAllProducts(): Product[] {
    return CYMBALMART_PRODUCTS;
  },

  getProductById(id: string): Product | undefined {
    return CYMBALMART_PRODUCTS.find((p) => p.id === id);
  },

  getProductsByCategory(category: ProductCategory): Product[] {
    return CYMBALMART_PRODUCTS.filter((p) => p.category === category);
  },

  getProductsForEvent(eventType: EventType): Product[] {
    return CYMBALMART_PRODUCTS.filter(
      (p) => p.supportedEvents.includes(eventType) || p.supportedEvents.includes('Custom Event')
    );
  },

  searchProducts(query: string): Product[] {
    const q = query.toLowerCase().trim();
    if (!q) return CYMBALMART_PRODUCTS;

    return CYMBALMART_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  },

  getCategories(): ProductCategory[] {
    const set = new Set<ProductCategory>();
    CYMBALMART_PRODUCTS.forEach((p) => set.add(p.category));
    return Array.from(set);
  }
};
