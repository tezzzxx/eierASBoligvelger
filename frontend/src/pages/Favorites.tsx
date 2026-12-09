import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import type { Apartment } from "../types";
import ApartmentCard from "../components/ApartmentCard";
import { useFavorites } from "../favorites/useFavorites";
import { MAX_FAVORITES } from "../favorites/context";

export default function Favorites() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const mine = apartments.filter((a) => favorites.includes(a.id));

  return (
    <main>
      <h1>Mine favoritter</h1>
      <p className="page-sub">
        {favorites.length} av {MAX_FAVORITES} favoritter valgt.
      </p>

      {mine.length === 0 ? (
        <p>
          Du har ingen favoritter ennå. <Link to="/boliger" className="text-link">Se alle boliger ›</Link>
        </p>
      ) : (
        <ul className="apartment-grid">
          {mine.map((a) => (
            <li key={a.id}>
              <ApartmentCard
                apartment={a}
                isFavorite={isFavorite(a.id)}
                onToggleFavorite={() => toggleFavorite(a.id)}
              />
            </li>
          ))}
        </ul>
      )}

      {favorites.length >= 2 && (
        <p>
          <Link to={`/sammenlign?a=${favorites[0]}&b=${favorites[1]}`} className="text-link">
            Sammenlign {favorites.length === 2 ? "dem" : "de to første"} ›
          </Link>
        </p>
      )}
    </main>
  );
}
