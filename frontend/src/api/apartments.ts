import type { Apartment, Sun } from "../types";

// Mock-data til Thea sitt API er klart.
const suns: Sun[] = ["MORNING", "ALL_DAY", "EVENING"];
const units = [
  "101",
  "102",
  "103",
  "201",
  "202",
  "203",
  "301",
  "302",
  "303",
  "401",
  "402",
  "403",
  "501",
  "502",
  "503",
];

export const apartments: Apartment[] = units.map((unit, i) => {
  const floor = Number(unit[0]);
  const rooms = (i % 3) + 2;
  const marketPrice = 4_200_000 + rooms * 900_000 + floor * 150_000;
  const price = Math.round((marketPrice * 0.82) / 10_000) * 10_000;

  return {
    id: Number(unit),
    unitNumber: unit,
    floor,
    rooms,
    areaSqm: 45 + rooms * 12 + floor * 2,
    price,
    marketPrice,
    savings: marketPrice - price,
    monthlyCost: Math.round((price * 0.0045) / 100) * 100,
    sun: suns[i % 3],
    view: floor >= 4 ? "Utsikt mot fjorden" : "Utsikt mot gården",
  };
});

export async function getApartments(): Promise<Apartment[]> {
  return apartments;
}

export async function getApartment(id: number): Promise<Apartment | undefined> {
  return apartments.find((a) => a.id === id);
}
