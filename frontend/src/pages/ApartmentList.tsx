import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no } from "../i18n/no";
import type { Apartment } from "../types";
import ApartmentCard from "../components/ApartmentCard";
import { useFavorites } from "../favorites/useFavorites";
import { MAX_FAVORITES, MIN_FAVORITES } from "../favorites/context";

export default function ApartmentList() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareMessage, setCompareMessage] = useState("");
  const { favorites, isFavorite, toggleFavorite, message } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  function toggleCompare(id: number) {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter((c) => c !== id));
      setCompareMessage("");
    } else if (compareIds.length >= 2) {
      setCompareMessage(no.list.compareMax);
    } else {
      setCompareIds([...compareIds, id]);
      setCompareMessage("");
    }
  }

  function cancelCompare() {
    setCompareIds([]);
    setCompareMessage("");
  }

  const unitOf = (id: number) =>
    apartments.find((a) => a.id === id)?.unitNumber;

  return (
    <main className={compareIds.length > 0 ? "has-compare-bar" : ""}>
      <h1>{no.list.title}</h1>

      <p>
        Favoritter: {favorites.length} av {MAX_FAVORITES}
      </p>
      {message && (
        <p role="alert" className="alert">
          {message}
        </p>
      )}

      {favorites.length >= MIN_FAVORITES && (
        <Link to="/rangering" className="start__cta">
          {no.list.toRanking} ›
        </Link>
      )}

      <ul className="apartment-grid">
        {apartments.map((a) => (
          <li key={a.id}>
            <ApartmentCard
              apartment={a}
              isFavorite={isFavorite(a.id)}
              onToggleFavorite={() => toggleFavorite(a.id)}
              isCompared={compareIds.includes(a.id)}
              onCompare={() => toggleCompare(a.id)}
            />
          </li>
        ))}
      </ul>

      {compareIds.length > 0 && (
        <div className="compare-bar" role="region" aria-label={no.list.compare}>
          {compareMessage && (
            <p role="alert" className="compare-bar__message">
              {compareMessage}
            </p>
          )}
          <div className="compare-bar__row">
            <span className="compare-bar__count">
              {compareIds.length} {no.list.compareCount}
            </span>
            <button
              type="button"
              className="compare-bar__cancel"
              onClick={cancelCompare}
            >
              {no.list.compareCancel}
            </button>
            <button
              type="button"
              className="compare-bar__go"
              disabled={compareIds.length < 2}
              onClick={() =>
                navigate(`/sammenlign?a=${compareIds[0]}&b=${compareIds[1]}`)
              }
            >
              {compareIds.length === 2
                ? `${no.list.compareGo} ${unitOf(compareIds[0])} og ${unitOf(compareIds[1])} ›`
                : `${no.list.compareGo} ›`}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
