import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SiteHeader from "./SiteHeader";

export default function Layout() {
  const { pathname } = useLocation();

  // Start øverst på hver ny side
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <SiteHeader />
      <div className="app-content">
        <Outlet />
      </div>
    </>
  );
}
