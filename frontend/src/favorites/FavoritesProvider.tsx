import { useEffect, useState, type ReactNode } from "react";
import { FavoritesContext, MAX_FAVORITES } from "./context";
import { no } from "../i18n/no";

const STORAGE_KEY = "boligvelger-favorites";

function loadFavorites(): number[] {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function FavoritesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [favorites, setFavorites] = useState<number[]>(loadFavorites);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Lagring er ikke tilgjengelig (f.eks. privat modus). Appen virker likevel.
    }
  }, [favorites]);

  // Meldingen («maks 3 favoritter») forsvinner av seg selv etter 3 sekunder
  useEffect(() => {
    if (!message) return;
    const t = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(t);
  }, [message]);

  function isFavorite(id: number) {
    return favorites.includes(id);
  }

  function toggleFavorite(id: number) {
    if (isFavorite(id)) {
      setFavorites(favorites.filter((f) => f !== id));
      setMessage("");
    } else if (favorites.length >= MAX_FAVORITES) {
      setMessage(no.favorite.max);
    } else {
      setFavorites([...favorites, id]);
      setMessage("");
    }
  }

  function moveFavorite(id: number, direction: "up" | "down") {
    // Bruker siste verdi (prev), så raske flytt etter hverandre blir riktige
    setFavorites((prev) => {
      const index = prev.indexOf(id);
      const target = direction === "up" ? index - 1 : index + 1;
      if (index === -1 || target < 0 || target >= prev.length) return prev;

      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, moveFavorite, message }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
