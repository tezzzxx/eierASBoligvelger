import { createContext } from "react";

export interface FavoritesState {
  favorites: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  moveFavorite: (id: number, direction: "up" | "down") => void;
  message: string;
}

export const MAX_FAVORITES = 3;
export const MIN_FAVORITES = 2;

export const FavoritesContext = createContext<FavoritesState | null>(null);
