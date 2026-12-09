import { createContext } from "react";

export interface FavoritesState {
  favorites: number[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  message: string;
}

export const MAX_FAVORITES = 3;

export const FavoritesContext = createContext<FavoritesState | null>(null);
