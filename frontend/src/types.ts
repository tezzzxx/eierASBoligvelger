export type Sun = "MORNING" | "ALL_DAY" | "EVENING";

export interface Apartment {
  id: number;
  unitNumber: string;
  floor: number;
  rooms: number;
  areaSqm: number;
  price: number;
  marketPrice: number;
  savings: number;
  monthlyCost: number;
  sun: Sun;
  view: string;
  imageUrl?: string;
}
