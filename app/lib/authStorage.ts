const AUTH_STATE_EVENT = "auth-state-changed";

export const authStateEventName = AUTH_STATE_EVENT;

export const notifyAuthStateChanged = (): void => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_STATE_EVENT));
};

export const isAuthenticated = async (): Promise<boolean> => {
  try {
    const res = await fetch("/api/auth/session", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.authenticated);
  } catch {
    return false;
  }
};

export const clearAuthSession = async (): Promise<void> => {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
  } finally {
    notifyAuthStateChanged();
  }
};
