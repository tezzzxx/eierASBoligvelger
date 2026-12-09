import type { Apartment, Sun } from "../types";

// Mock-data brukes bare hvis backend ikke svarer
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

const mockApartments: Apartment[] = units.map((unit, i) => {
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

// Slik ser JSON-en fra Spring ut (ApartmentDto)
interface ApartmentDto {
  apartmentId: number;
  unitNumber: string;
  price: number;
  marketPrice: number;
  savings: number;
  sizeSqm: number;
  rooms: number;
  floor: number;
  sun: Sun;
  view: string;
}

const fromDto = (d: ApartmentDto): Apartment => ({
  id: d.apartmentId,
  unitNumber: d.unitNumber,
  floor: d.floor,
  rooms: d.rooms,
  areaSqm: d.sizeSqm,
  price: d.price,
  marketPrice: d.marketPrice,
  savings: d.savings,
  monthlyCost: Math.round((d.price * 0.0045) / 100) * 100,
  sun: d.sun,
  view: d.view,
});

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getApartments(): Promise<Apartment[]> {
  try {
    const data = await fetchJson<ApartmentDto[]>("/api/apartments");
    return data.map(fromDto);
  } catch {
    console.warn("Backend svarer ikke, bruker mock-data");
    return mockApartments;
  }
}

export async function getApartment(id: number): Promise<Apartment | undefined> {
  try {
    return fromDto(await fetchJson<ApartmentDto>(`/api/apartments/${id}`));
  } catch {
    return mockApartments.find((a) => a.id === id);
  }
}
