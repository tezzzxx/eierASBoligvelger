import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import { MIN_FAVORITES } from "../favorites/context";
import SavingsBadge from "../components/SavingsBadge";
import "./pages.css";

const GAP = 8; // samme som gap i .ranking__list (var(--space-s))

const swap = (ids: number[], i: number, j: number) => {
  const next = [...ids];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function Ranking() {
  const { favorites, moveFavorite } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [dragId, setDragId] = useState<number | null>(null);
  const [dragDy, setDragDy] = useState(0);
  const [movedId, setMovedId] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");

  const items = useRef(new Map<number, HTMLLIElement>());
  const lastTops = useRef(new Map<number, number>());
  const originY = useRef(0);
  const highlightTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  // Rekkefølgen i favorites er rangeringen
  const ranked = favorites
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  // Animasjon: når rekkefølgen endres glir kortene til sin nye plass (FLIP)
  useLayoutEffect(() => {
    items.current.forEach((el, id) => {
      const top = el.offsetTop;
      const before = lastTops.current.get(id);
      if (before !== undefined && before !== top && id !== dragId && !reducedMotion()) {
        el.animate(
          [{ transform: `translateY(${before - top}px)` }, { transform: "translateY(0)" }],
          { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
      }
      lastTops.current.set(id, top);
    });
  }, [favorites, apartments, dragId]);

  function move(a: Apartment, direction: "up" | "down") {
    const index = order.current.indexOf(a.id);
    const newPlace = direction === "up" ? index : index + 2;
    moveFavorite(a.id, direction);
    setMovedId(a.id);
    setAnnounce(`${no.apartment.unit} ${a.unitNumber} ${no.ranking.movedTo} nr. ${newPlace}`);
    window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => setMovedId(null), 700);
  }

  // Dra og slipp med mus eller finger.
  // Vi lytter på hele vinduet, ikke bare på grepet: når React flytter kortet i
  // lista mister grepet «pointer capture», og da kom aldri slipp-hendelsen frem.
  const order = useRef<number[]>(favorites);
  const moveRef = useRef(move);
  useLayoutEffect(() => {
    order.current = favorites;
    moveRef.current = move;
  });

  function onPointerDown(e: PointerEvent<HTMLButtonElement>, id: number) {
    e.preventDefault();
    originY.current = e.clientY;
    setDragId(id);
    setDragDy(0);
  }

  useEffect(() => {
    if (dragId === null) return;

    function onMove(e: globalThis.PointerEvent) {
      if (dragId === null) return;
      const a = apartments.find((x) => x.id === dragId);
      if (!a) return;
      let dy = e.clientY - originY.current;

      // Flytt så mange plasser som trengs, også når man drar fort
      for (;;) {
        const ids = order.current;
        const index = ids.indexOf(dragId);
        const next = items.current.get(ids[index + 1]);
        const prev = items.current.get(ids[index - 1]);
        if (next && dy > next.offsetHeight / 2) {
          moveRef.current(a, "down");
          order.current = swap(ids, index, index + 1);
          originY.current += next.offsetHeight + GAP;
          dy -= next.offsetHeight + GAP;
        } else if (prev && dy < -prev.offsetHeight / 2) {
          moveRef.current(a, "up");
          order.current = swap(ids, index, index - 1);
          originY.current -= prev.offsetHeight + GAP;
          dy += prev.offsetHeight + GAP;
        } else break;
      }
      setDragDy(dy);
    }

    function onUp() {
      setDragId(null);
      setDragDy(0);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragId, apartments]);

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
        {ranked.map((a, i) => {
          const dragging = dragId === a.id;
          return (
            <li
              key={a.id}
              ref={(el) => {
                if (el) items.current.set(a.id, el);
                else items.current.delete(a.id);
              }}
              className={`ranking__item ${dragging ? "is-dragging" : ""} ${
                movedId === a.id && !dragging ? "is-moved" : ""
              }`}
              style={dragging ? { transform: `translateY(${dragDy}px)` } : undefined}
            >
              <button
                type="button"
                className="ranking__handle"
                aria-label={`${no.ranking.drag}: ${no.apartment.unit} ${a.unitNumber}`}
                onPointerDown={(e) => onPointerDown(e, a.id)}
              >
                ⠿
              </button>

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
          );
        })}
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
