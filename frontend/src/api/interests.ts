import { no } from "../i18n/no";

export interface SubmitResult {
  receiptReference: string;
  submittedAt: string;
  apartmentIds: number[];
}

export type SubmitResponse =
  | { ok: true; result: SubmitResult }
  | { ok: false; message: string };

const errorText = (code?: string) =>
  (code && (no.errors as Record<string, string>)[code]) || no.errors.UNKNOWN;

// Sender rangeringen til backend: [førstevalg, andrevalg, tredjevalg]
export async function submitRanking(
  apartmentIds: number[],
): Promise<SubmitResponse> {
  const token = document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] ?? "";
  try {
    const res = await fetch("/api/interests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-XSRF-TOKEN": decodeURIComponent(token),
      },
      body: JSON.stringify(apartmentIds),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      const code = res.status === 401 ? "UNAUTHORIZED" : body?.error;
      return { ok: false, message: errorText(code) };
    }
    return { ok: true, result: body as SubmitResult };
  } catch {
    return { ok: false, message: no.errors.NETWORK };
  }
}
