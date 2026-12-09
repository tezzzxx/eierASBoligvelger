import { useEffect, useState, type CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { getApartment } from "../api/apartments";
import { formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import "./WhyCheaper.css";

// Fordeling av det man sparer mellom utbyggers fortjeneste og megler/salg.
// Kun for visning i søylene – vi har ikke det faktiske tallet.
const PROFIT_SHARE = 0.65;

export default function WhyCheaper() {
  const { id } = useParams();
  const [apartment, setApartment] = useState<Apartment>();

  useEffect(() => {
    getApartment(Number(id)).then(setApartment);
  }, [id]);

  // Åpnet fra menyen (/hvorfor) har ingen leilighet – da går «tilbake» til listen
  const back = id ? `/leilighet/${id}` : "/";

  // Søylebredder i prosent av markedsprisen (standard hvis data ikke er lastet)
  const build = apartment ? (apartment.price / apartment.marketPrice) * 100 : 82;
  const rest = 100 - build;
  const bars = {
    "--build": `${build}%`,
    "--profit": `${rest * PROFIT_SHARE}%`,
    "--broker": `${rest * (1 - PROFIT_SHARE)}%`,
  } as CSSProperties;

  return (
    <main className="why">
      <Link to={back} className="why__back">
        ‹ Tilbake
      </Link>

      <h1 className="why__title">Hvorfor er det billigere?</h1>
      <p className="why__intro">
        Hos EIER kjøper du boligen til innkjøpspris, ikke til markedspris. Det betyr at du betaler det
        boligen faktisk koster.
      </p>

      <section className="why__box why__box--yellow">
        <h2>Hva betaler du for?</h2>

        <div className="why__bars" style={bars}>
          <div className="why__bar-labels">
            <strong>Vanlig nybygg</strong>
            <strong>Markedspris</strong>
          </div>
          <div className="why__bar" aria-hidden="true">
            <span className="why__seg why__seg--build" />
            <span className="why__seg why__seg--profit" />
            <span className="why__seg why__seg--broker" />
          </div>

          <div className="why__bar-labels">
            <strong>Med EIER</strong>
            <strong>Du betaler</strong>
          </div>
          <div className="why__bar" aria-hidden="true">
            <span className="why__seg why__seg--build" />
          </div>
        </div>

        <ul className="why__legend">
          <li className="why__legend--build">Byggekostnad: tomt, materialer og bygging</li>
          <li className="why__legend--profit">Fortjeneste til utbygger: kuttes ut</li>
          <li className="why__legend--broker">Megler og salg: kuttes ut</li>
        </ul>

        <div className="why__note">
          {apartment && (
            <p>
              For denne leiligheten: markedspris {formatKr(apartment.marketPrice)}, din pris{" "}
              {formatKr(apartment.price)}. Du sparer {formatKr(apartment.savings)}.
            </p>
          )}
          <p>Det du sparer er forskjellen mellom de to søylene. Derfor er tallet ulikt for hver leilighet.</p>
        </div>
      </section>

      <section className="why__box">
        <h2>Slik gjør EIER det</h2>
        <ol className="why__steps">
          <li>
            <strong>Kjøperne samles før byggestart</strong>
            <p>
              Du melder interesse sammen med mange andre. Når nok kjøpere er med, vet EIER at boligene
              blir solgt.
            </p>
          </li>
          <li>
            <strong>Ingen megler</strong>
            <p>Boligvelgeren gjør jobben en megler ellers gjør. Du velger og rangerer selv.</p>
          </li>
          <li>
            <strong>Ingen fortjeneste på toppen</strong>
            <p>Du betaler innkjøpsprisen, slik som i den gamle OBOS-modellen.</p>
          </li>
        </ol>
      </section>

      <section className="why__box">
        <h2>Hva betyr tallene?</h2>
        <dl className="why__terms">
          <dt>Markedspris</dt>
          <dd>Hva en tilsvarende ny bolig koster i området.</dd>
          <dt>Din pris</dt>
          <dd>Det du betaler hos EIER.</dd>
          <dt>Du sparer</dt>
          <dd>Markedsprisen minus din pris.</dd>
          <dt>Lavere i måneden*</dt>
          <dd>Du trenger et mindre boliglån, så du betaler mindre hver måned.</dd>
        </dl>
        <p className="why__footnote">
          *Regnet med 5 % rente og 30 års nedbetaling. Banken din kan gi en annen rente.
        </p>
      </section>

      <section className="why__box why__box--grey">
        <h2>Godt å vite</h2>
        <p>
          Boligene bygges bare hvis nok kjøpere blir med. Innflytting er 2–3 år frem i tid. Du kan endre
          rekkefølgen på favorittene dine fram til fristen.
        </p>
      </section>

      <Link to={back} className="why__button">
        {id ? "Tilbake til boligen" : "Se alle boliger"}
      </Link>
    </main>
  );
}
