import { Link } from "react-router-dom";
import { PROJECT } from "../project";
import AccountButton from "./minside/AccountButton";
import WishList from "./minside/WishList";
import { useMyPage } from "./minside/useMyPage";
import "./MyPage.css";

const STEPS = ["Velg favoritter", "Sett i rekkefølge", "Send inn", "Kvittering"];

export default function MyPage() {
  const d = useMyPage();
  const me = d.me;
  if (!me) return <p className="page-sub">Laster …</p>;

  return (
    <div className="me">
      <div className="me-head">
        <h1>Hei, {me.firstName}</h1>
        <AccountButton loggedIn={!d.isTestData} />
      </div>

      {d.isTestData && (
        <p className="me-testnote">
          Du er ikke logget inn, så siden viser testdata. Logg inn med BankID for å se dine egne
          opplysninger.
        </p>
      )}

      <section className="me-card">
        <h2 className="me-h2">Slik ligger du an</h2>
        <ol className="me-steps">
          {STEPS.map((s, i) => (
            <li
              key={s}
              className={i < d.step ? "is-done" : i === d.step ? "is-current" : undefined}
            >
              <span className="me-dot">{i < d.step ? "✓" : i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <div className="me-next">
          <p>
            {d.submitted
              ? `Ferdig! Kvitteringskoden din er ${me.receiptReference ?? ""}.`
              : `Du har ${d.daysLeft} dager igjen til fristen ${PROJECT.deadline}.`}
          </p>
          {!d.submitted &&
            (d.canSubmit ? (
              <Link to="/bekreft" className="me-btn">
                Se over og send inn ›
              </Link>
            ) : (
              <Link to="/boliger" className="me-btn">
                Velg favoritter ›
              </Link>
            ))}
        </div>
      </section>

      <div className="me-grid">
        <section className="me-card">
          <div className="me-head">
            <h2 className="me-h2">Dine ønsker</h2>
            {d.ranked.length > 0 && (
              <Link to="/rangering" className="text-link">
                Endre rekkefølge ›
              </Link>
            )}
          </div>
          <WishList ranked={d.ranked} />
        </section>
        <section className="me-card">
          <h2 className="me-h2">Køplass</h2>
          {me.queuePosition ? (
            <>
              <p className="me-big">
                {me.queuePosition}
                {me.totalBuyers && <small> av {me.totalBuyers}</small>}
              </p>
              <p className="me-muted">
                {d.ahead === 0
                  ? "Du får velge først."
                  : `De ${d.ahead} før deg får velge først. Derfor lønner det seg å ha flere ønsker.`}
              </p>
            </>
          ) : (
            <p className="me-muted">Du har ikke fått køplass ennå.</p>
          )}
        </section>
      </div>
    </div>
  );
}
