import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApartments } from "../api/apartments";
import ApartmentCard from "../components/ApartmentCard";
import { MAX_FAVORITES, MIN_FAVORITES } from "../favorites/context";
import { useFavorites } from "../favorites/useFavorites";
import { formatKr, no } from "../i18n/no";
import { floorPlanFor } from "../images";
import { PROJECT } from "../project";
import type { Apartment, Sun } from "../types";
import "./Building.css";

// Én side for å velge leilighet: bygg- og listevisning med de samme filtrene.
// Brukes både på /bygget og /boliger.

const FLOORS = [5, 4, 3, 2, 1];
const SUNS: { value: Sun; label: string }[] = [
  { value: "MORNING", label: "Morgen" },
  { value: "ALL_DAY", label: "Hele dagen" },
  { value: "EVENING", label: "Kveld" },
];

type View = "building" | "list";
type SortKey = "savings" | "price" | "floor";

const bedroomsOf = (a: Apartment) => a.rooms - 1;
const columnOf = (a: Apartment) => Number(a.unitNumber.slice(1));

const mill = (n: number) =>
  (n / 1_000_000).toLocaleString("nb-NO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " mill.";

export default function Building() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [view, setView] = useState<View>("building");
  const [bedrooms, setBedrooms] = useState<number | null>(null);
  const [sun, setSun] = useState<Sun | null>(null);
  const [sort, setSort] = useState<SortKey>("savings");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareMessage, setCompareMessage] = useState("");
  const { favorites, isFavorite, toggleFavorite, message } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  // Viser bare soverom-valg som faktisk finnes i dataene (backend eller mock)
  const bedroomOptions = [...new Set(apartments.map(bedroomsOf))].sort(
    (x, y) => x - y,
  );

  // Kolonne = siste sifre i leilighetsnummeret (104 -> 4). Antall kolonner
  // følger dataene, så bygget tåler at noen etasjer har flere leiligheter.
  const maxColumn = Math.max(3, ...apartments.map(columnOf));
  const columns = Array.from({ length: maxColumn }, (_, i) => i + 1);

  const matches = (a: Apartment) =>
    (bedrooms === null || bedroomsOf(a) === bedrooms) &&
    (sun === null || a.sun === sun);

  const sorted = apartments.filter(matches).sort((x, y) => {
    if (sort === "price") return x.price - y.price;
    if (sort === "floor") return y.floor - x.floor;
    return y.savings - x.savings;
  });

  const selected = apartments.find((a) => a.id === selectedId);
  const unitOf = (id: number) =>
    apartments.find((a) => a.id === id)?.unitNumber;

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

  return (
    <main className={`pick ${selected ? "has-sheet" : ""}`}>
      <p className="pick__sub">
        {PROJECT.name} · {apartments.length} ledige
      </p>
      <h1 className="pick__title">Velg leilighet</h1>
      <p className="pick__intro">
        Filtrer, trykk på en leilighet for å se den, og marker favorittene dine
        med ♡.
      </p>

      <div className="pick__filters">
        <div className="pick__group" role="group" aria-label="Soverom">
          <span className="pick__label">Soverom</span>
          <Chip active={bedrooms === null} onClick={() => setBedrooms(null)}>
            Alle
          </Chip>
          {bedroomOptions.map((b) => (
            <Chip key={b} active={bedrooms === b} onClick={() => setBedrooms(b)}>
              {b}
            </Chip>
          ))}
        </div>

        <div className="pick__group" role="group" aria-label="Sol">
          <span className="pick__label">Sol</span>
          {SUNS.map((s) => (
            <Chip
              key={s.value}
              active={sun === s.value}
              onClick={() => setSun(sun === s.value ? null : s.value)}
            >
              {s.label}
            </Chip>
          ))}
        </div>

        {view === "list" && (
          <label className="pick__sort">
            <span className="pick__label">Sorter</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
            >
              <option value="savings">Størst besparelse</option>
              <option value="price">Lavest pris</option>
              <option value="floor">Høyest etasje</option>
            </select>
          </label>
        )}

      </div>

        <div className="pick__toggle pick__toggle--row" role="group" aria-label="Visning">
          <button
            type="button"
            aria-pressed={view === "building"}
            onClick={() => setView("building")}
          >
            Bygg
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            Liste
          </button>
        </div>

      <div className="pick__layout with-panel">
        {view === "building" ? (
          <section aria-label="Bygget">
            <div className="pick__compass" aria-hidden="true">
              <span>Vest</span>
              <span>Øst</span>
            </div>
            <div
              className="pick__facade"
              style={{ "--cols": columns.length } as CSSProperties}
            >
              {FLOORS.map((floor) => (
                <div key={floor} className="pick__floor">
                  <span className="pick__floor-number" aria-hidden="true">
                    {floor}.
                  </span>
                  {columns.map((col) => {
                    const a = apartments.find(
                      (x) => x.floor === floor && columnOf(x) === col,
                    );
                    if (!a) {
                      return (
                        <div
                          key={col}
                          className="pick__unit pick__unit--empty"
                          aria-hidden="true"
                        />
                      );
                    }
                    const fav = isFavorite(a.id);
                    const on = matches(a);
                    return (
                      <div
                        key={a.id}
                        className={[
                          "pick__unit",
                          on ? "is-match" : "is-dimmed",
                          selectedId === a.id ? "is-selected" : "",
                        ].join(" ")}
                      >
                        <button
                          type="button"
                          className="pick__unit-select"
                          aria-pressed={selectedId === a.id}
                          aria-label={`Leilighet ${a.unitNumber}, ${bedroomsOf(a)} soverom, ${mill(a.price)}${fav ? ", favoritt" : ""}`}
                          onClick={() => setSelectedId(a.id)}
                        >
                          <strong>{a.unitNumber}</strong>
                          <span className="pick__unit-meta">
                            {bedroomsOf(a)} soverom · {a.areaSqm} m²
                          </span>
                          <span className="pick__unit-price">
                            {mill(a.price)}
                          </span>
                          <span className="pick__unit-save">
                            Sparer {mill(a.savings)}
                          </span>
                        </button>
                        <button
                          type="button"
                          className={`pick__heart ${fav ? "is-favorite" : ""}`}
                          aria-pressed={fav}
                          aria-label={fav ? no.favorite.remove : no.favorite.add}
                          onClick={() => toggleFavorite(a.id)}
                        >
                          {fav ? "♥" : "♡"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <p className="pick__note">
              Vest til venstre, øst til høyre. Høyere etasje gir bedre utsikt.
            </p>
          </section>
        ) : (
          <section aria-label="Liste">
            {sorted.length === 0 ? (
              <p className="pick__empty">Ingen leiligheter passer filtrene.</p>
            ) : (
              <ul className="apartment-grid pick__list">
                {sorted.map((a) => (
                  <li key={a.id}>
                    <ApartmentCard
                      apartment={a}
                      isFavorite={isFavorite(a.id)}
                      onToggleFavorite={() => toggleFavorite(a.id)}
                      isCompared={compareIds.includes(a.id)}
                      onCompare={() => toggleCompare(a.id)}
                      onSelect={() => setSelectedId(a.id)}
                      isSelected={selectedId === a.id}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        <aside
          className={`pick__panel ${selected ? "is-open" : ""}`}
          aria-label="Valgt leilighet"
        >
          {selected ? (
            <>
              <div className="pick__panel-top">
                <h2>Leilighet {selected.unitNumber}</h2>
                <button
                  type="button"
                  className="pick__close"
                  aria-label="Lukk"
                  onClick={() => setSelectedId(null)}
                >
                  ✕
                </button>
              </div>
              <p className="pick__panel-meta">
                {bedroomsOf(selected)} soverom · {selected.areaSqm} m² ·{" "}
                {selected.floor}. etasje · {no.sun[selected.sun]}
              </p>
              <div className="pick__savings">
                <span>Du sparer ca.</span>
                <strong>{formatKr(selected.savings)}</strong>
                <div className="pick__price">
                  <span>Din pris</span>
                  <b>{mill(selected.price)}</b>
                </div>
              </div>
              <img
                className="pick__plan"
                src={floorPlanFor(bedroomsOf(selected))}
                alt={`Plantegning, ${bedroomsOf(selected)} soverom`}
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <div className="pick__actions">
                <button
                  type="button"
                  className={`pick__btn pick__btn--ghost ${isFavorite(selected.id) ? "is-favorite" : ""}`}
                  aria-pressed={isFavorite(selected.id)}
                  onClick={() => toggleFavorite(selected.id)}
                >
                  {isFavorite(selected.id) ? "♥ Favoritt" : "♡ Favoritt"}
                </button>
                <Link
                  to={`/leilighet/${selected.id}`}
                  className="pick__btn pick__btn--primary"
                >
                  Se leilighet ›
                </Link>
              </div>
              {message && (
                <p role="alert" className="pick__panel-message">
                  {message}
                </p>
              )}
              {(() => {
                // En annen leilighet er allerede valgt: gå rett til sammenligning
                const other = compareIds.find((c) => c !== selected.id);
                if (other !== undefined && !compareIds.includes(selected.id)) {
                  return (
                    <button
                      type="button"
                      className="pick__compare-link"
                      onClick={() =>
                        navigate(`/sammenlign?a=${other}&b=${selected.id}`)
                      }
                    >
                      ⚖ Sammenlign med {unitOf(other)} ›
                    </button>
                  );
                }
                if (compareIds.includes(selected.id)) {
                  return (
                    <div className="pick__compare-hint">
                      <span>✓ Valgt. Trykk på en annen leilighet.</span>
                      <button
                        type="button"
                        className="pick__compare-undo"
                        onClick={() => toggleCompare(selected.id)}
                      >
                        Angre
                      </button>
                    </div>
                  );
                }
                return (
                  <button
                    type="button"
                    className="pick__compare-link"
                    onClick={() => toggleCompare(selected.id)}
                  >
                    ⚖ Sammenlign med en annen
                  </button>
                );
              })()}
            </>
          ) : (
            <p className="pick__panel-empty">
              Trykk på en leilighet for å se pris, besparelse og plantegning
              her.
            </p>
          )}
        </aside>
      </div>

      <div className="pick__bar" role="region" aria-label="Dine valg">
        {/* Når arket er åpent vises meldingen der i stedet, så det ikke blir dobbelt */}
        {((message && !selected) || compareMessage) && (
          <p role="alert" className="pick__bar-message">
            {compareMessage || message}
          </p>
        )}
        <div className="pick__bar-row">
          <span className="pick__bar-count">
            <b>
              {favorites.length} av {MAX_FAVORITES}
            </b>{" "}
            favoritter
            <span className="pick__bar-hint">
              {favorites.length < MIN_FAVORITES
                ? ` · velg minst ${MIN_FAVORITES}`
                : ""}
            </span>
          </span>
          <div className="pick__bar-buttons">
            {compareIds.length > 0 && (
              <button
                type="button"
                className="pick__btn pick__btn--ghost"
                disabled={compareIds.length < 2}
                onClick={() =>
                  navigate(`/sammenlign?a=${compareIds[0]}&b=${compareIds[1]}`)
                }
              >
                {compareIds.length === 2
                  ? `Sammenlign ${unitOf(compareIds[0])} og ${unitOf(compareIds[1])}`
                  : "Velg én til å sammenligne"}
              </button>
            )}
            <button
              type="button"
              className="pick__btn pick__btn--primary"
              disabled={favorites.length < MIN_FAVORITES}
              onClick={() => navigate("/rangering")}
            >
              {no.list.toRanking} ›
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`pick__chip ${active ? "is-active" : ""}`}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
