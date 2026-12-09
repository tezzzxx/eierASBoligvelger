import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Compare from "./Compare";
import { getApartments } from "../api/apartments";
import { useFavorites } from "../favorites/useFavorites";
import { MIN_FAVORITES } from "../favorites/context";
import type { Apartment } from "../types";

export default function ComparePage() {
  const [params] = useSearchParams();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const ids = [Number(params.get("a")), Number(params.get("b"))];
  const chosen = ids
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  return (
    <Compare
      apartments={chosen}
      isFavorite={isFavorite}
      onToggleFavorite={toggleFavorite}
      canRank={favorites.length >= MIN_FAVORITES}
    />
  );
}
