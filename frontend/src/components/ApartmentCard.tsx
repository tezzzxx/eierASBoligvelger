import { Link } from "react-router-dom";
import type { Apartment } from "../types";
import { no, formatKr } from "../i18n/no";
import SavingsBadge from "./SavingsBadge";
import HeartButton from "./HeartButton";
import "./components.css";

interface Props {
  apartment: Apartment;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onCompare?: () => void;
  isCompared?: boolean;
  // Når satt: klikk på kortet velger det (viser panelet) i stedet for å åpne siden
  onSelect?: () => void;
  isSelected?: boolean;
}

export default function ApartmentCard({
  apartment,
  isFavorite,
  onToggleFavorite,
  onCompare,
  isCompared = false,
  onSelect,
  isSelected = false,
}: Props) {
  const a = apartment;

  return (
    <Link
      to={`/leilighet/${a.id}`}
      className={`apartment-card ${isSelected ? "is-selected" : ""}`}
      aria-current={isSelected || undefined}
      onClick={(e) => {
        if (!onSelect) return;
        e.preventDefault();
        onSelect();
      }}
    >
      <div className="apartment-card__top">
        <strong>
          {no.apartment.unit} {a.unitNumber}
        </strong>
        <HeartButton isFavorite={isFavorite} onToggle={onToggleFavorite} />
      </div>

      <p className="apartment-card__meta">
        {a.rooms - 1} soverom · {a.areaSqm} m² · {a.floor}.{" "}
        {no.apartment.floor} · {no.sun[a.sun]}
      </p>

      <p className="apartment-card__price">{formatKr(a.price)}</p>

      <div className="apartment-card__bottom">
        <SavingsBadge amount={a.savings} />

        {onCompare && (
          <button
            type="button"
            className={`compare-button ${isCompared ? "is-selected" : ""}`}
            aria-pressed={isCompared}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onCompare();
            }}
          >
            {isCompared
              ? `✓ ${no.list.compareSelected}`
              : `⚖ ${no.list.compare}`}
          </button>
        )}
      </div>
    </Link>
  );
}
