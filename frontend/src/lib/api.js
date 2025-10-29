// Simple API helper for frontend to talk to backend
const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}

export async function shortenUrl(longUrl) {
  // backend route is POST /shorten
  return request("/shorten", {
    method: "POST",
    body: JSON.stringify({ longUrl }),
  });
}

export async function fetchLinks() {
  // backend exposes analytics at GET /analytics which returns { success, urls }
  return request("/analytics");
}

export async function fetchAnalytics(shortId) {
  // backend doesn't have per-id analytics; fetch all and filter client-side
  const res = await fetchLinks();
  const urls = Array.isArray(res) ? res : res.urls || [];
  return urls.find((u) => u.shortId === shortId || u._id === shortId) || null;
}

export default { shortenUrl, fetchLinks, fetchAnalytics };
