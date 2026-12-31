import { useSyncExternalStore } from "react";

// A pretend login, for show only. It just remembers "signed in" in this browser
// tab. It protects nothing: replace it with real sessions when there is a backend.
const KEY = "demo-signed-in";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function signIn() {
  sessionStorage.setItem(KEY, "yes");
  listeners.forEach((listener) => listener());
}

export function signOut() {
  sessionStorage.removeItem(KEY);
  listeners.forEach((listener) => listener());
}

/** True after signing in or signing up. Updates the component when it changes. */
export function useIsSignedIn() {
  return useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(KEY) === "yes",
    () => false, // on the server there is no browser tab, so start signed out
  );
}
