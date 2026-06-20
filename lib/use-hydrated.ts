"use client";

import { useSyncExternalStore } from "react";

function subscribe() {
  return () => {};
}

/** Avoid hydration mismatch when reading zustand-persisted client state during SSR. */
export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

type PersistApi = {
  hasHydrated: () => boolean;
  onFinishHydration: (fn: () => void) => () => void;
};

/** Wait until a zustand persist store has rehydrated from localStorage. */
export function usePersistHydrated(store: { persist: PersistApi }) {
  return useSyncExternalStore(
    (onStoreChange) => store.persist.onFinishHydration(onStoreChange),
    () => store.persist.hasHydrated(),
    () => false
  );
}
