"use client";

import * as React from "react";
import type { DesktopUpdateState } from "@/types/desktop";

export interface DesktopUpdaterSnapshot extends DesktopUpdateState {
  isDesktop: boolean;
}

const SERVER_SNAPSHOT: DesktopUpdaterSnapshot = {
  isDesktop: false,
  status: "idle",
  version: "",
  availableVersion: null,
  percent: 0,
  message: null,
};

let currentSnapshot: DesktopUpdaterSnapshot = SERVER_SNAPSHOT;
let initialized = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((cb) => cb());
}

function initBridge() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  const bridge = window.desktopApp;
  if (!bridge?.isDesktop) return;

  currentSnapshot = { ...currentSnapshot, isDesktop: true };
  bridge.onUpdateStatus?.((next) => {
    currentSnapshot = { ...next, isDesktop: true };
    notify();
  });
  bridge.getUpdateState?.().then((initial) => {
    if (initial) {
      currentSnapshot = { ...initial, isDesktop: true };
      notify();
    }
  }).catch(() => {});
}

function subscribe(callback: () => void) {
  initBridge();
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): DesktopUpdaterSnapshot {
  initBridge();
  return currentSnapshot;
}

function getServerSnapshot(): DesktopUpdaterSnapshot {
  return SERVER_SNAPSHOT;
}

export function useDesktopUpdater() {
  const state = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const checkForUpdates = React.useCallback(async () => {
    const next = await window.desktopApp?.checkForUpdates?.();
    if (next) {
      currentSnapshot = { ...next, isDesktop: true };
      notify();
    }
  }, []);

  const installUpdate = React.useCallback(async () => {
    await window.desktopApp?.installUpdate?.();
  }, []);

  return { ...state, checkForUpdates, installUpdate };
}
