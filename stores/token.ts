// stores/token.ts

const ACCESS_TOKEN_KEY = "access_token";

const decodeExpiry = (token: string): number | null => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp ?? null;
  } catch {
    return null;
  }
};

export const tokenStore = {
  getAccessToken: (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  },

  setAccessToken: (token: string): void => {
    if (typeof window === "undefined") return;
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
    console.log("[TokenStore] Access token stored");
  },

  clearAccessToken: (): void => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    console.log("[TokenStore] Access token cleared");
  },

  hasAccessToken: (): boolean => {
    if (typeof window === "undefined") return false;
    return !!localStorage.getItem(ACCESS_TOKEN_KEY);
  },

  isTokenExpired: (): boolean => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!token) return true;
    const exp = decodeExpiry(token);
    if (!exp) return false;
    return Date.now() / 1000 > exp;
  },

  getTokenExpiry: (): Date | null => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (!token) return null;
    const exp = decodeExpiry(token);
    return exp ? new Date(exp * 1000) : null;
  },
};