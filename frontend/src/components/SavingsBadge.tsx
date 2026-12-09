import { no, formatKr } from "../i18n/no";
import "./components.css";

interface Props {
  amount: number;
}

export default function SavingsBadge({ amount }: Props) {
  return (
    <span className="savings-badge">
      {no.apartment.savings} {formatKr(amount)}
    </span>
  );
}