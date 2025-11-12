const KEY = "sbk_auth";

export function isAuth() {
  return !!localStorage.getItem(KEY);
}

export function login(user) {
  localStorage.setItem(KEY, JSON.stringify({ user, ts: Date.now() }));
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(KEY))?.user || null;
  } catch {
    return null;
  }
}
