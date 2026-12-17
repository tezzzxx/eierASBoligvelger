// Henter den innloggede brukeren fra backend (GET /api/buyers/me).
// Til backend har laget endepunktet bruker vi en testkjøper fra data.sql.

export interface Me {
  firstName: string;
  lastName: string;
  queuePosition: number | null;
  totalBuyers: number | null;
  role: "BUYER" | "ADMIN";
  submittedAt: string | null;
  receiptReference: string | null;
}

const testBuyer: Me = {
  firstName: "Mathias",
  lastName: "Johnsen",
  queuePosition: 12,
  totalBuyers: 32,
  role: "BUYER",
  submittedAt: null,
  receiptReference: null,
};

export async function getMe(): Promise<{ me: Me; isTestData: boolean }> {
  try {
    const res = await fetch("/api/buyers/me", { credentials: "include" });
    if (!res.ok) throw new Error(String(res.status));
    const data = (await res.json()) as Partial<Me> & { queueSize?: number };
    return {
      me: {
        firstName: data.firstName ?? "",
        lastName: data.lastName ?? "",
        queuePosition: data.queuePosition ?? null,
        totalBuyers: data.queueSize ?? null,
        role: data.role ?? "BUYER",
        submittedAt: data.submittedAt ?? null,
        receiptReference: data.receiptReference ?? null,
      },
      isTestData: false,
    };
  } catch {
    return { me: testBuyer, isTestData: true };
  }
}
