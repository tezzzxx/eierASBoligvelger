import { logout, LOGIN_URL } from "../../api/auth";

// Logg ut når man er logget inn, ellers Logg inn med BankID
export default function AccountButton({
  loggedIn,
  className = "",
}: {
  loggedIn: boolean;
  className?: string;
}) {
  return loggedIn ? (
    <button type="button" className={`me-logout ${className}`} onClick={logout}>
      Logg ut
    </button>
  ) : (
    <a href={LOGIN_URL} className={`me-login ${className}`}>
      Logg inn med BankID
    </a>
  );
}
