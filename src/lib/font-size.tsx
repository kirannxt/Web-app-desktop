"use client";

import * as React from "react";

export type FontSizeOption = "sm" | "md" | "lg" | "xl";

export const FONT_SIZE_OPTIONS: ReadonlyArray<{
  value: FontSizeOption;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  { value: "sm", label: "Small",       shortLabel: "S",  description: "Compact view" },
  { value: "md", label: "Default",     shortLabel: "M",  description: "Standard size" },
  { value: "lg", label: "Large",       shortLabel: "L",  description: "Easier reading" },
  { value: "xl", label: "Extra Large", shortLabel: "XL", description: "Maximum clarity" },
];

const STORAGE_KEY = "saibooks_font_size";
const DEFAULT_SIZE: FontSizeOption = "md";
const listeners = new Set<() => void>();

function isValidFontSize(v: string | null): v is FontSizeOption {
  return v === "sm" || v === "md" || v === "lg" || v === "xl";
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", callback);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", callback);
    }
  };
}

function getSnapshot(): FontSizeOption {
  if (typeof window === "undefined") return DEFAULT_SIZE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return isValidFontSize(raw) ? raw : DEFAULT_SIZE;
  } catch {
    return DEFAULT_SIZE;
  }
}

function getServerSnapshot(): FontSizeOption {
  return DEFAULT_SIZE;
}

export function setFontSizePreference(size: FontSizeOption) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, size);
  } catch {
    // ignore storage errors
  }
  document.documentElement.dataset.fontSize = size;
  listeners.forEach((cb) => cb());
}

export function useFontSize() {
  const fontSize = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  React.useEffect(() => {
    document.documentElement.dataset.fontSize = fontSize;
  }, [fontSize]);

  return { fontSize, setFontSize: setFontSizePreference };
}

export function FontSizeSync() {
  useFontSize();
  return null;
}
