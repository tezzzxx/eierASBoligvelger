import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { getApartment } from "../api/apartments";
import { no, formatKr } from "../i18n/no";
import type { Apartment, Sun } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import Gallery from "../components/Gallery";
import CompareWith from "../components/CompareWith";
import { floorPlanFor, imagesFor } from "../images";
import "./ApartmentDetail.css";

// Omtrentlig solvindu per solforhold (klokketimer)
const SUN_HOURS: Record<Sun, [number, number]> = {
  MORNING: [6, 12],
  ALL_DAY: [10, 20],
  EVENING: [15, 21],
};
const DAY_START = 6;
const DAY_END = 22;

// Retning ut fra plassering: 01 vest, 02 hjørnet mot sør-vest, 03 øst
const ORIENTATION: Record<string, string> = { "1": "Vest", "2": "Hjørne sør-vest", "3": "Øst" };

// Lavere lån per måned: 5 % rente, 30 år
const monthlyLower = (amount: number) => {
  const r = 0.05 / 12;
  return Math.round((amount * r) / (1 - Math.pow(1 + r, -360)) / 100) * 100;
};

const formatMill = (n: number) =>
  new Intl.NumberFormat("nb-NO", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(
    n / 1_000_000,
  ) + " mill.";

export default function ApartmentDetail() {
  const { id } = useParams();
  const [apartment, setApartment] = useState<Apartment>();
  const { isFavorite, toggleFavorite, message } = useFavorites();
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    getApartment(Number(id)).then(setApartment);
  }, [id]);

  if (!apartment) return <p>Laster …</p>;

  const a = apartment;
  const [sunFrom, sunTo] = SUN_HOURS[a.sun];
  const span = DAY_END - DAY_START;
  const sunStyle = {
    "--from": `${((sunFrom - DAY_START) / span) * 100}%`,
    "--to": `${((DAY_END - sunTo) / span) * 100}%`,
  } as CSSProperties;
  const fav = isFavorite(a.id);
  const bedrooms = a.rooms - 1;

  return (
    <main className="detail">
      <Link to="/boliger" className="detail__back">
        ‹ Alle boliger
      </Link>

      <h1 className="detail__title">
        {no.apartment.unit} {a.unitNumber}
      </h1>
      <p className="detail__meta">
        {a.rooms} {no.apartment.rooms} · {a.areaSqm} m² · {a.floor}. {no.apartment.floor} ·{" "}
        {ORIENTATION[a.unitNumber.slice(-1)]}
      </p>

      <section className="detail__savings">
        <p className="detail__savings-label">Du sparer ca.</p>
        <p className="detail__savings-amount">{formatKr(a.savings)}</p>
        <p className="detail__savings-monthly">
          ≈ {formatKr(monthlyLower(a.savings))} lavere i måneden*
        </p>
        <div className="detail__price-row">
          <span>{no.apartment.marketPrice}</span>
          <strong>{formatMill(a.marketPrice)}</strong>
        </div>
        <div className="detail__price-row detail__price-row--dark">
          <span>{no.apartment.price}</span>
          <strong>{formatMill(a.price)}</strong>
        </div>
        <Link to={`/leilighet/${a.id}/hvorfor`} className="detail__why">
          Hvorfor er det billigere? ›
        </Link>
      </section>

      <section className="detail__card detail__card--sun">
        <h2>Sol</h2>
        <p>
          {no.sun[a.sun]}, ca. kl. {sunFrom}–{sunTo}
        </p>
        <div className="detail__sun-bar" style={sunStyle} aria-hidden="true" />
        <div className="detail__sun-scale" aria-hidden="true">
          <span>06</span>
          <span>10</span>
          <span>14</span>
          <span>18</span>
          <span>22</span>
        </div>
      </section>

      <div className="detail__facts">
        <div>
          <span>Utsikt</span>
          <strong>{a.view}</strong>
        </div>
        <div>
          <span>Soverom</span>
          <strong>{a.rooms - 1}</strong>
        </div>
        <div>
          <span>Pris per m²</span>
          <strong>{formatKr(Math.round(a.price / a.areaSqm / 1000) * 1000)}</strong>
        </div>
        <div>
          <span>Innflytting</span>
          <strong>Høst 2028</strong>
        </div>
      </div>

      <section className="detail__card detail__card--plan">
        <h2>Plantegning</h2>
        <button type="button" className="detail__plan" onClick={() => setShowGallery(true)}>
          <img
            src={floorPlanFor(bedrooms)}
            alt={`Plantegning for leilighet ${a.unitNumber}, ${bedrooms} soverom`}
            onError={(e) => e.currentTarget.classList.add("is-missing")}
          />
        </button>
        <p className="detail__plan-note">
          Illustrasjon · {bedrooms} soverom · {a.areaSqm} m²
        </p>
        <button type="button" className="detail__gallery-link" onClick={() => setShowGallery(true)}>
          Se bilder av leilighet {a.unitNumber} ›
        </button>
      </section>

      <CompareWith current={a} />

      {showGallery && (
        <Gallery
          title={`${no.apartment.unit} ${a.unitNumber}`}
          images={imagesFor(bedrooms)}
          onClose={() => setShowGallery(false)}
        />
      )}

      {message && (
        <p className="detail__message" role="alert">
          {message}
        </p>
      )}

      <button
        type="button"
        className="detail__favorite"
        aria-pressed={fav}
        onClick={() => toggleFavorite(a.id)}
      >
        {fav ? `♥ ${no.favorite.remove}` : `♡ ${no.favorite.add}`}
      </button>
    </main>
  );
}