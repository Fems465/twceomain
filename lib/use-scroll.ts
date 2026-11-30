"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  addEventListener("scroll", cb, { passive: true });
  addEventListener("resize", cb);
  return () => {
    removeEventListener("scroll", cb);
    removeEventListener("resize", cb);
  };
};

/** A boolean derived from the scroll position; re-renders only when it flips. */
export function useScrollFlag(test: () => boolean) {
  return useSyncExternalStore(subscribe, test, () => false);
}
