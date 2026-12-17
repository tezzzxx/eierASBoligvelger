import { Link } from "react-router-dom";
import { viewImageFor } from "../../images";
import { formatKr, no } from "../../i18n/no";
import type { Apartment } from "../../types";
import { isCorner } from "./useMyPage";

// Ønskene i rekkefølge, med utsiktsbildet til hver leilighet
export default function WishList({ ranked }: { ranked: Apartment[] }) {
  if (ranked.length === 0) {
    return (
      <p className="me-muted">
        Du har ingen favoritter ennå.{" "}
        <Link to="/boliger" className="text-link">
          Velg leilighet ›
        </Link>
      </p>
    );
  }
  return (
    <ol className="me-wishes">
      {ranked.map((a, i) => {
        const view = viewImageFor(a.rooms - 1);
        return (
          <li key={a.id} className="me-wish">
            <span className="me-wish__num" aria-label={`Valg ${i + 1}`}>
              {i + 1}
            </span>
            <figure className="me-wish__view">
              <img src={view.src} alt={`${view.caption}, leilighet ${a.unitNumber}`} />
              <figcaption>{a.view}</figcaption>
            </figure>
            <div className="me-wish__info">
              <Link to={`/leilighet/${a.id}`} className="me-wish__unit">
                Leilighet {a.unitNumber}
              </Link>
              {isCorner(a.unitNumber) && <span className="me-tag">Hjørne</span>}
              <div className="me-muted">
                {a.rooms - 1} soverom · {a.areaSqm} m² · {a.floor}. etasje · {no.sun[a.sun]}
              </div>
              <div className="me-wish__price">
                {formatKr(a.price)}
                <span className="me-save">Spar {formatKr(a.savings)}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
