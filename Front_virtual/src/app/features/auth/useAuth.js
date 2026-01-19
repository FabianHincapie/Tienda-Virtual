import { create } from "zustand";
import { setAuthToken } from "../../services/api";

const STORAGE_KEY = "tienda_auth";

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

export const useAuth = create((set) => {
  const session = loadSession();

  // ✅ al cargar la app, si hay token lo ponemos en axios
  if (session.token) setAuthToken(session.token);

  return {
    user: session.user,
    token: session.token,

    setSession: (user, token) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, token }));
      setAuthToken(token);
      set({ user, token });
    },

    logout: () => {
      localStorage.removeItem(STORAGE_KEY);
      setAuthToken(null);
      set({ user: null, token: null });
    },
  };
});
