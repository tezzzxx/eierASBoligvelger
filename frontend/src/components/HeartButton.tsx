import { no } from "../i18n/no";
import "./components.css";

interface Props {
  isFavorite: boolean;
  onToggle: () => void;
}

export default function HeartButton({ isFavorite, onToggle }: Props) {
  return (
    <button
      type="button"
      className={`heart-button ${isFavorite ? "is-favorite" : ""}`}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? no.favorite.remove : no.favorite.add}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
    >
      {isFavorite ? "♥" : "♡"}
    </button>
  );
}