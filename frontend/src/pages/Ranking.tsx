import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import { MIN_FAVORITES } from "../favorites/context";
import SavingsBadge from "../components/SavingsBadge";
import "./pages.css";

export default function Ranking() {
  const { favorites, moveFavorite } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  // Rekkefølgen i favorites er rangeringen
  const ranked = favorites
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  if (favorites.length < MIN_FAVORITES) {
    return (
      <main className="ranking">
        <Link to="/boliger">{no.ranking.backToList}</Link>
        <h1>{no.ranking.title}</h1>
        <p className="alert">{no.ranking.tooFew}</p>
      </main>
    );
  }

  return (
    <main className="ranking">
      <Link to="/boliger">{no.ranking.backToList}</Link>
      <h1>{no.ranking.title}</h1>
      <p className="ranking__intro">{no.ranking.intro}</p>

      <ol className="ranking__list">
        {ranked.map((a, i) => (
          <li key={a.id} className="ranking__item">
            <span className="ranking__place" aria-hidden="true">
              {i + 1}
            </span>

            <div className="ranking__info">
              <strong>
                {i + 1}. {no.ranking.choice}: {no.apartment.unit} {a.unitNumber}
              </strong>
              <span>
                {a.rooms} {no.apartment.rooms} · {a.floor}. {no.apartment.floor}{" "}
                · {formatKr(a.price)}
              </span>
              <SavingsBadge amount={a.savings} />
            </div>

            <div className="ranking__arrows">
              <button
                type="button"
                onClick={() => moveFavorite(a.id, "up")}
                disabled={i === 0}
                aria-label={`${no.ranking.moveUp}: ${no.apartment.unit} ${a.unitNumber}`}
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => moveFavorite(a.id, "down")}
                disabled={i === ranked.length - 1}
                aria-label={`${no.ranking.moveDown}: ${no.apartment.unit} ${a.unitNumber}`}
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>

      <Link to="/bekreft" className="start__cta">
        {no.ranking.next} ›
      </Link>
    </main>
  );
}
