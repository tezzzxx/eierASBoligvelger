
export async function submitRanking(apartmentIds: number[]): Promise<boolean> {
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
    return res.ok;
  } catch {
    return false;
  }
}