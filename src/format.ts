import type { Product } from "./types";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const decimal = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatPrice = (value: number) => brl.format(value);
export const formatRate = (value: number) => decimal.format(value);

interface Aisle {
  number: number;
  label: string;
  code: string;
}

const AISLES: Record<string, Aisle> = {
  "men's clothing": { number: 1, label: "Masculino", code: "M" },
  "women's clothing": { number: 2, label: "Feminino", code: "F" },
  jewelery: { number: 3, label: "Joias", code: "J" },
  electronics: { number: 4, label: "Eletrônicos", code: "E" },
};

export const AISLE_NAV = Object.entries(AISLES)
  .map(([key, aisle]) => ({ key, ...aisle }))
  .sort((a, b) => a.number - b.number);

export function aisleOf(category: string): Aisle {
  return AISLES[category] ?? { number: 0, label: category, code: "X" };
}

export function sortCategories(categories: string[]): string[] {
  return [...categories].sort((a, b) => {
    const left = aisleOf(a).number || 99;
    const right = aisleOf(b).number || 99;
    return left - right || a.localeCompare(b);
  });
}

export const shelfCode = (product: Product) =>
  `${aisleOf(product.category).code}-${String(product.id).padStart(2, "0")}`;

export const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
