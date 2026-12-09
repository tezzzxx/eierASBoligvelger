import { useContext } from "react";
import { FavoritesContext } from "./context";

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites må brukes inni <FavoritesProvider>");
  }
  return context;
}
