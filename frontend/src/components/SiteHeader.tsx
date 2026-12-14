import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { no } from "../i18n/no";
import { useFavorites } from "../favorites/useFavorites";
import { logout, useMe } from "../api/auth";
import "./SiteHeader.css";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  const me = useMe();

  // Med minst to favoritter går «Sammenlign» rett til de to første
  const compareHref =
    favorites.length >= 2 ? `/sammenlign?a=${favorites[0]}&b=${favorites[1]}` : "/sammenlign";

  const links = [
    { to: "/boliger", label: "Alle boliger", end: true },
    { to: "/favoritter", label: `Mine favoritter (${favorites.length})` },
    { to: compareHref, label: no.list.compare },
  ];

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__logo" onClick={close}>
          {no.appName}
        </Link>

        <button
          type="button"
          className="site-header__burger"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Lukk meny" : "Åpne meny"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="site-nav" className={`site-header__nav ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              end={l.end}
              onClick={close}
              className={({ isActive }) => (isActive ? "is-active" : undefined)}
            >
              {l.label}
            </NavLink>
          ))}
          {me && (
            <button type="button" className="site-header__logout" onClick={logout}>
              {no.auth.logout}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
