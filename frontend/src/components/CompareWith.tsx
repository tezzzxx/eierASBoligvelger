import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getApartments } from "../api/apartments";
import { useFavorites } from "../favorites/useFavorites";
import { formatKr } from "../i18n/no";
import type { Apartment } from "../types";
import "./CompareWith.css";

// 2.4: Sammenlign direkte fra leilighetssiden, uten å gå tilbake til lista
export default function CompareWith({ current }: { current: Apartment }) {
  const navigate = useNavigate();
  const { favorites } = useFavorites();
  const [others, setOthers] = useState<Apartment[]>([]);
  const [picked, setPicked] = useState("");

  useEffect(() => {
    getApartments().then((all) =>
      setOthers(
        all
          .filter((a) => a.id !== current.id)
          .sort((a, b) => a.unitNumber.localeCompare(b.unitNumber)),
      ),
    );
  }, [current.id]);

  const favs = favorites
    .filter((id) => id !== current.id)
    .map((id) => others.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  const go = (otherId: number) => navigate(`/sammenlign?a=${current.id}&b=${otherId}`);

  return (
    <section className="detail__card compare-with">
      <h2>Sammenlign med en annen leilighet</h2>

      {favs.length > 0 && (
        <>
          <p className="compare-with__label">Dine favoritter</p>
          <div className="compare-with__chips">
            {favs.map((a) => (
              <button
                key={a.id}
                type="button"
                className="compare-with__chip"
                onClick={() => go(a.id)}
              >
                <span className="compare-with__heart">♥</span> {a.unitNumber} · {a.rooms - 1} soverom
              </button>
            ))}
          </div>
        </>
      )}

      <label className="compare-with__label" htmlFor="compare-with-select">
        {favs.length > 0 ? "Eller velg en annen" : "Velg leilighet"}
      </label>
      <div className="compare-with__row">
        <select
          id="compare-with-select"
          value={picked}
          onChange={(e) => setPicked(e.target.value)}
        >
          <option value="">Velg …</option>
          {others.map((a) => (
            <option key={a.id} value={a.id}>
              {a.unitNumber} · {a.rooms - 1} sov. · {(a.price / 1_000_000).toFixed(2).replace(".", ",")} mill.
            </option>
          ))}
        </select>
        <button
          type="button"
          className="compare-with__go"
          disabled={!picked}
          onClick={() => go(Number(picked))}
        >
          Sammenlign ›
        </button>
      </div>
    </section>
  );
}
