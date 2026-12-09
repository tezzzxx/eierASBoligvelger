// Sender rangeringen til backend: [førstevalg, andrevalg, tredjevalg]
export async function submitRanking(apartmentIds: number[]): Promise<boolean> {
  try {
    const res = await fetch("/api/interests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(apartmentIds),
    });
    return res.ok;
  } catch {
    return false;
  }
}
