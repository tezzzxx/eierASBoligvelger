import { useEffect, useState } from "react";
import { getMe, type Me } from "../../api/me";
import { getApartments } from "../../api/apartments";
import { useFavorites } from "../../favorites/useFavorites";
import { MIN_FAVORITES } from "../../favorites/context";
import type { Apartment } from "../../types";

// Fristen i maskinlesbar form, brukes til «X dager igjen»
const DEADLINE = new Date("2026-12-31T23:59:00+01:00");

export const isCorner = (unit: string) => unit.endsWith("04");

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("nb-NO", { dateStyle: "long", timeStyle: "short" }).format(
    new Date(iso),
  );
}

export function useMyPage() {
  const { favorites } = useFavorites();
  const [me, setMe] = useState<Me | null>(null);
  const [isTestData, setIsTestData] = useState(false);
  const [apartments, setApartments] = useState<Apartment[]>([]);

  useEffect(() => {
    getMe().then((r) => {
      setMe(r.me);
      setIsTestData(r.isTestData);
    });
    getApartments().then(setApartments);
  }, []);

  const ranked = favorites
    .map((id) => apartments.find((a) => a.id === id))
    .filter((a): a is Apartment => a !== undefined);

  const submitted = me?.submittedAt != null;
  const [daysLeft] = useState(() =>
    Math.max(0, Math.ceil((DEADLINE.getTime() - Date.now()) / 86_400_000)),
  );
  const canSubmit = favorites.length >= MIN_FAVORITES;
  const ahead = me?.queuePosition ? me.queuePosition - 1 : null;

  // Hvilket steg brukeren er på: 0 velg, 1 rekkefølge, 2 send inn, 3 ferdig
  const step = submitted ? 3 : canSubmit ? 2 : favorites.length > 0 ? 1 : 0;

  return { me, isTestData, ranked, submitted, daysLeft, canSubmit, ahead, step };
}
