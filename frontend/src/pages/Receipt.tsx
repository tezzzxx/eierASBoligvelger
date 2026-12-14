import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no } from "../i18n/no";
import type { Apartment } from "../types";
import type { SubmitResult } from "../api/interests";
import "./pages.css";

export default function Receipt() {
  const location = useLocation();
  const [result, setResult] = useState<SubmitResult | null>(
    (location.state as SubmitResult | null) ?? null,
  );
  const [checked, setChecked] = useState(result !== null);
  const [apartments, setApartments] = useState<Apartment[]>([]);

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  // Åpnet direkte (f.eks. etter oppdatering): hent innsendingen fra backend
  useEffect(() => {
    if (result) return;
    fetch("/api/buyers/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((me) => {
        if (me?.receiptReference && me?.submittedAt) {
          setResult({
            receiptReference: me.receiptReference,
            submittedAt: me.submittedAt,
            apartmentIds: [],
          });
        }
      })
      .catch(() => undefined)
      .finally(() => setChecked(true));
  }, [result]);

  if (!checked) return <p>Laster …</p>;

  if (!result) {
    return (
      <main className="ranking">
        <p className="alert">{no.receipt.missing}</p>
        <Link to="/bekreft" className="start__cta">
          Til innsending ›
        </Link>
      </main>
    );
  }

  const sentAt = new Intl.DateTimeFormat("nb-NO", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(result.submittedAt));

  const ranked = result.apartmentIds
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  return (
    <main className="ranking">
      <section className="receipt__hero" role="status">
        <span className="receipt__check" aria-hidden="true">
          ✓
        </span>
        <h1>{no.receipt.title}</h1>
        <p>
          {no.receipt.sentAt}: {sentAt}
        </p>
        <p className="receipt__reference">
          {no.receipt.reference}: <strong>{result.receiptReference}</strong>
        </p>
        <p className="receipt__reference-hint">{no.receipt.referenceHint}</p>
      </section>

      {ranked.length > 0 && (
        <section className="confirm__deadline">
          <h2 className="receipt__h2">{no.receipt.yourOrder}</h2>
          <ol className="receipt__order">
            {ranked.map((a, i) => (
              <li key={a.id}>
                {i + 1}. {no.ranking.choice}: {no.apartment.unit} {a.unitNumber}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="start__how">
        <h2>{no.receipt.nextTitle}</h2>
        <ol className="start__steps">
          {no.receipt.nextSteps.map((step, i) => (
            <li key={step} className="start__step">
              <span className="start__number" aria-hidden="true">
                {i + 1}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <Link to="/" className="start__cta">
        {no.receipt.backHome}
      </Link>
    </main>
  );
}
