export async function api(path, options = {}) {
  const ageOk = localStorage.getItem("mira_age_ok") === "1";
  const res = await fetch(`/api${path}`, {
    credentials: "same-origin",
    ...options,
    headers: { "Content-Type": "application/json", "X-Age-Confirmed": ageOk ? "yes" : "no", ...options.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status}).`);
  return data;
}
