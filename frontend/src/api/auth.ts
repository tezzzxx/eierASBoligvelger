import { useEffect, useState } from "react";

export type Me = {
  firstName: string;
  lastName: string;
  role: "BUYER" | "ADMIN";
};

export const LOGIN_URL = "/oauth2/authorization/idura";

export function useMe() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);

  useEffect(() => {
    fetch("/api/buyers/me")
      .then((res) => (res.ok ? res.json() : null))
      .then(setMe)
      .catch(() => setMe(null));
  }, []);

  return me;
}

export async function logout() {
  const token = document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? "";
  await fetch("/api/logout", {
    method: "POST",
    headers: { "X-XSRF-TOKEN": decodeURIComponent(token) },
  });
  window.location.href = "/";
}
