import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { useFavorites } from "../favorites/useFavorites";
import { PROJECT } from "../project";
import type { Apartment, Sun } from "../types";
import "./Building.css";

const FLOORS = [5, 4, 3, 2, 1];

const SUN_SHORT: Record<Sun, string> = {
  MORNING: "Morgensol",
  ALL_DAY: "Sol hele dagen",
  EVENING: "Kveldssol",
};

const mill = (n: number) =>
  (n / 1_000_000).toLocaleString("nb-NO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " mill.";

export default function Building() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const { isFavorite } = useFavorites();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  return (
    <main className="building">
      <Link to="/" className="building__back">
        ‹ Tilbake
      </Link>

      <p className="building__sub">
        {PROJECT.name} · {apartments.length} ledige
      </p>
      <h1 className="building__title">Velg en leilighet</h1>
      <p className="building__intro">
        Trykk på en leilighet i bygget for å se pris, sol og plantegning.
      </p>

      <div className="building__legend">
        <span className="building__legend-item">
          <span className="building__swatch" /> Ledig
        </span>
        <span className="building__legend-item">
          <span className="building__swatch building__swatch--fav" /> Din favoritt
        </span>
      </div>

      <div className="building__compass" aria-hidden="true">
        <span>Vest</span>
        <span>Øst</span>
      </div>

      <div className="building__roof" aria-hidden="true" />
      <div className="building__facade">
        {FLOORS.map((floor) => (
          <div key={floor} className="building__floor">
            <span className="building__floor-number" aria-hidden="true">
              {floor}.
            </span>

            {apartments
              .filter((a) => a.floor === floor)
              .sort((x, y) => x.unitNumber.localeCompare(y.unitNumber))
              .map((a) => {
                const fav = isFavorite(a.id);
                return (
                  <Link
                    key={a.id}
                    to={`/leilighet/${a.id}`}
                    className={`building__unit ${fav ? "is-favorite" : ""}`}
                    aria-label={`Leilighet ${a.unitNumber}, ${a.rooms} rom, ${mill(a.price)}, ${SUN_SHORT[a.sun]}${fav ? ", favoritt" : ""}`}
                  >
                    <strong>{a.unitNumber}</strong>
                    <span>
                      {a.rooms} rom · {mill(a.price)}
                    </span>
                    <span className="building__sun">{SUN_SHORT[a.sun]}</span>
                  </Link>
                );
              })}
          </div>
        ))}
      </div>
      <div className="building__ground" aria-hidden="true" />

      <p className="building__note">
        Hjørnet mot sør ligger i midten. Høyere etasje = bedre utsikt.
      </p>

      <Link to="/boliger" className="building__cta">
        Se alle som liste og velg favoritter ›
      </Link>
    </main>
  );
}