import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { no } from "../i18n/no";
import type { Apartment } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import "./pages.css";

export default function Receipt() {
  const { favorites } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [sentAt] = useState(() =>
    new Intl.DateTimeFormat("nb-NO", {
      dateStyle: "long",
      timeStyle: "short",
    }).format(new Date()),
  );

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const ranked = favorites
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
      </section>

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
