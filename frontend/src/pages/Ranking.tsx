import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import { MIN_FAVORITES } from "../favorites/context";
import SavingsBadge from "../components/SavingsBadge";
import "./pages.css";

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function Ranking() {
  const { favorites, moveFavorite } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [dragId, setDragId] = useState<number | null>(null);
  const [movedId, setMovedId] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");

  const items = useRef(new Map<number, HTMLLIElement>());
  const lastTops = useRef(new Map<number, number>());
  const highlightTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  // Rekkefølgen i favorites er rangeringen
  const ranked = favorites
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  // Animasjon: når rekkefølgen endres glir kortene til sin nye plass.
  // Ikke mens man drar, ellers kan kortene «hoppe» frem og tilbake.
  useLayoutEffect(() => {
    items.current.forEach((el, id) => {
      const top = el.offsetTop;
      const before = lastTops.current.get(id);
      if (before !== undefined && before !== top && dragId === null && !reducedMotion()) {
        el.animate(
          [{ transform: `translateY(${before - top}px)` }, { transform: "translateY(0)" }],
          { duration: 300, easing: "ease-out" },
        );
      }
      lastTops.current.set(id, top);
    });
  }, [favorites, apartments, dragId]);

  function move(a: Apartment, direction: "up" | "down") {
    const newPlace = favorites.indexOf(a.id) + (direction === "up" ? 0 : 2);
    moveFavorite(a.id, direction);
    setMovedId(a.id);
    setAnnounce(`${no.apartment.unit} ${a.unitNumber} ${no.ranking.movedTo} nr. ${newPlace}`);
    window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setMovedId(null), 700);
  }

  // Dra og slipp: når kortet dras inn over et annet kort, bytter de plass
  function onDragEnter(target: Apartment) {
    if (dragId === null || dragId === target.id) return;
    const dragged = ranked.find((a) => a.id === dragId);
    if (!dragged) return;
    // Flytt helt frem til kortet man drar over, også om man hopper over ett
    const steps = favorites.indexOf(target.id) - favorites.indexOf(dragId);
    for (let k = 0; k < Math.abs(steps); k++) move(dragged, steps < 0 ? "up" : "down");
  }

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
          <li
            key={a.id}
            ref={(el) => {
              if (el) items.current.set(a.id, el);
              else items.current.delete(a.id);
            }}
            draggable
            onDragStart={() => setDragId(a.id)}
            onDragEnter={() => onDragEnter(a)}
            onDragOver={(e) => e.preventDefault()}
            onDragEnd={() => setDragId(null)}
            className={`ranking__item ${dragId === a.id ? "is-dragging" : ""} ${
              movedId === a.id && dragId === null ? "is-moved" : ""
            }`}
          >
            <span className="ranking__handle" aria-hidden="true">
              ⠿
            </span>

            <span className="ranking__place" aria-hidden="true">
              {i + 1}
            </span>

            <div className="ranking__info">
              <strong>
                {i + 1}. {no.ranking.choice}: {no.apartment.unit} {a.unitNumber}
              </strong>
              <span>
                {a.rooms} {no.apartment.rooms} · {a.floor}. {no.apartment.floor} ·{" "}
                {formatKr(a.price)}
              </span>
              <SavingsBadge amount={a.savings} />
            </div>

            <div className="ranking__arrows">
              <button
                type="button"
                onClick={() => move(a, "up")}
                disabled={i === 0}
                aria-label={`${no.ranking.moveUp}: ${no.apartment.unit} ${a.unitNumber}`}
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(a, "down")}
                disabled={i === ranked.length - 1}
                aria-label={`${no.ranking.moveDown}: ${no.apartment.unit} ${a.unitNumber}`}
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>

      <p className="visually-hidden" aria-live="polite">
        {announce}
      </p>

      <Link to="/bekreft" className="start__cta">
        {no.ranking.next} ›
      </Link>
    </main>
  );
}
