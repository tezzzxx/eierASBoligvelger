import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Apartment } from "../types";
import { no, formatKr } from "../i18n/no";
import HeartButton from "../components/HeartButton";
import SavingsBadge from "../components/SavingsBadge";
import "../components/components.css";

interface Props {
  apartments: Apartment[]; // de to boligene som sammenlignes
  isFavorite: (id: Apartment["id"]) => boolean;
  onToggleFavorite: (id: Apartment["id"]) => void;
  nextHref?: string;
  canRank?: boolean; // true når brukeren har minst 2 favoritter
}

// Lavere lån per måned: 5 % rente, 30 år
const monthly = (amount: number) => {
  const r = 0.05 / 12;
  const n = 360;
  return Math.round((amount * r) / (1 - Math.pow(1 + r, -n)) / 100) * 100;
};

type Row = {
  label: string;
  value: (a: Apartment) => number;
  show: (a: Apartment) => string;
  best: "max" | "min";
};

const rows: Row[] = [
  {
    label: "Din pris",
    value: (a) => a.price,
    show: (a) => formatKr(a.price),
    best: "min",
  },
  {
    label: "Du sparer",
    value: (a) => a.savings,
    show: (a) => formatKr(a.savings),
    best: "max",
  },
  {
    label: "Lavere i måneden*",
    value: (a) => monthly(a.savings),
    show: (a) => formatKr(monthly(a.savings)),
    best: "max",
  },
  {
    label: "Størrelse",
    value: (a) => a.areaSqm,
    show: (a) => `${a.areaSqm} m² · ${a.rooms} rom`,
    best: "max",
  },
  {
    label: "Pris per m²",
    value: (a) => a.price / a.areaSqm,
    show: (a) => formatKr(Math.round(a.price / a.areaSqm / 1000) * 1000),
    best: "min",
  },
  {
    label: "Etasje",
    value: (a) => a.floor,
    show: (a) => `${a.floor}. etasje`,
    best: "max",
  },
];

export default function Compare({
  apartments,
  isFavorite,
  onToggleFavorite,
  nextHref = "/rangering",
  canRank = false,
}: Props) {
  if (apartments.length < 2) {
    return (
      <main className="compare">
        <Link to="/boliger">‹ Tilbake til boligene</Link>
        <h1>Sammenlign</h1>
        <p className="compare__sub">
          Velg to boliger med «Sammenlign»-knappen i listen.
        </p>
      </main>
    );
  }

  const cols = { "--cols": apartments.length } as CSSProperties;

  return (
    <main className="compare">
      <Link to="/boliger">‹ Tilbake til boligene</Link>
      <h1>Sammenlign {apartments.length} boliger</h1>
      <p className="compare__sub">
        ✓ viser hvilken som er best på hver linje. Trykk ♡ på den du vil ha med
        videre.
      </p>

      <div className="compare__grid" style={cols}>
        {apartments.map((a) => (
          <div key={a.id} className="compare__head">
            <strong>
              {no.apartment.unit} {a.unitNumber}
            </strong>
            <SavingsBadge amount={a.savings} />
            <HeartButton
              isFavorite={isFavorite(a.id)}
              onToggle={() => onToggleFavorite(a.id)}
            />
          </div>
        ))}
      </div>

      {rows.map((row) => {
        const values = apartments.map(row.value);
        const bestValue =
          row.best === "max" ? Math.max(...values) : Math.min(...values);
        const allSame = values.every((v) => v === values[0]);
        return (
          <section key={row.label} className="compare__row">
            <p className="compare__label">{row.label}</p>
            <div className="compare__grid" style={cols}>
              {apartments.map((a, i) => {
                const isBest = !allSame && values[i] === bestValue;
                return (
                  <div
                    key={a.id}
                    className={`compare__cell ${isBest ? "is-best" : ""}`}
                  >
                    {row.show(a)} {isBest && "✓"}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      <section className="compare__row">
        <p className="compare__label">Sol</p>
        <div className="compare__grid" style={cols}>
          {apartments.map((a) => (
            <div key={a.id} className="compare__cell">
              {no.sun[a.sun]}
            </div>
          ))}
        </div>
      </section>

      <p className="compare__note">
        *Ved 5 % rente og 30 års nedbetaling. Hjertet ditt bestemmer, ikke
        tallene: sol og utsikt kan være viktigere enn pris.
      </p>

      {canRank ? (
        <Link to={nextHref} className="compare__next">
          Sett dem i rekkefølge ›
        </Link>
      ) : (
        <p className="alert" role="status">
          Trykk ♡ på minst 2 boliger for å sette dem i rekkefølge.
        </p>
      )}
    </main>
  );
}
