const BASE_URL = process.env.VUE_APP_API_URL;
const ENDPOINT = `${BASE_URL}/protecciones`;

export async function getProtecciones() {
  try {
    const res = await fetch(ENDPOINT);
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`HTTP ${res.status} – ${txt}`);
    }
    return res.json();
  } catch (e) {
    console.error("❌ getProtecciones() error:", e, { BASE_URL, ENDPOINT });
    throw e;
  }
}

export async function getProteccionById(id) {
  const url = `${ENDPOINT}/${id}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} al cargar ${url}`);
  return res.json();
}
