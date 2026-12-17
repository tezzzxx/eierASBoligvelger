import { Link, useSearchParams } from "react-router-dom";
import { LOGIN_URL, useMe } from "../api/auth";
import { no } from "../i18n/no";
import { PROJECT } from "../project";
import "./pages.css";

export default function Start() {
  const me = useMe();
  const [params] = useSearchParams();

  return (
    <main className="start">
      {params.has("error") && (
        <p role="alert" className="start__error">
          {no.auth.failed}
        </p>
      )}

      <section className="start__hero">
        <p className="start__notice">{no.start.notice}</p>
        <h1>
          {no.start.intro} {PROJECT.name}
        </h1>
        <p className="start__about">{no.start.about}</p>
        <p className="start__deadline">
          {no.start.deadlineLabel}: <strong>{PROJECT.deadline}</strong>
        </p>
      </section>

      <section className="start__how" aria-labelledby="how-title">
        <h2 id="how-title">{no.start.howTitle}</h2>
        <ol className="start__steps">
          {no.start.steps.map((step, i) => (
            <li key={step.title} className="start__step">
              <span className="start__number" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="start__note">{no.start.notGuaranteed}</p>
      </section>

      <Link to="/bygget" className="start__cta">
        {no.start.cta} ›
      </Link>
      {me === null && (
        <>
          <a href={LOGIN_URL} className="start__cta start__cta--secondary">
            {no.auth.login}
          </a>
          <p className="start__login-hint">{no.start.loginHint}</p>
        </>
      )}
    </main>
  );
}
