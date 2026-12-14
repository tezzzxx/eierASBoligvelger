import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { submitRanking } from "../api/interests";
import { no, formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import { useFavorites } from "../favorites/useFavorites";
import { MIN_FAVORITES } from "../favorites/context";
import { PROJECT } from "../project";
import "./pages.css";

export default function Confirm() {
  const { favorites } = useFavorites();
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [checked, setChecked] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getApartments().then(setApartments);
  }, []);

  const ranked = favorites
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  if (favorites.length < MIN_FAVORITES) {
    return (
      <main className="ranking">
        <Link to="/boliger">{no.ranking.backToList}</Link>
        <p className="alert">{no.ranking.tooFew}</p>
      </main>
    );
  }

  const handleSend = async () => {
    setSending(true);
    setError("");
    const res = await submitRanking(favorites);
    if (!res.ok) {
      // Bli på siden og vis feilen, ikke gå til kvittering
      setError(res.message);
      setSending(false);
      return;
    }
    navigate("/kvittering", { state: res.result });
  };

  return (
    <main className="ranking">
      <Link to="/rangering">{no.confirm.edit}</Link>
      <h1>{no.confirm.title}</h1>
      <p className="ranking__intro">{no.confirm.intro}</p>

      <ol className="ranking__list">
        {ranked.map((a, i) => (
          <li key={a.id} className="ranking__item">
            <span className="ranking__place" aria-hidden="true">
              {i + 1}
            </span>
            <div className="ranking__info">
              <strong>
                {i + 1}. {no.ranking.choice}: {no.apartment.unit} {a.unitNumber}
              </strong>
              <span>
                {a.rooms - 1} soverom · {a.floor}. {no.apartment.floor}{" "}
                · {formatKr(a.price)}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <p className="confirm__deadline">
        {no.confirm.deadline}: <strong>{PROJECT.deadline}</strong>
        <br />
        {no.confirm.reminder}
      </p>

      <label className="confirm__check">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />
        {no.confirm.checkbox}
      </label>

      {error && (
        <p className="alert" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        className="start__cta confirm__send"
        disabled={!checked || sending}
        aria-busy={sending}
        onClick={handleSend}
      >
        {sending ? "Sender …" : no.confirm.send}
      </button>
    </main>
  );
}
