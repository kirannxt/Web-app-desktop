export type DesktopUpdateStatus =
  | "idle"
  | "checking"
  | "available"
  | "downloading"
  | "downloaded"
  | "up-to-date"
  | "error";

export interface DesktopUpdateState {
  status: DesktopUpdateStatus;
  version: string;
  availableVersion: string | null;
  percent: number;
  message: string | null;
}

export interface DesktopAppBridge {
  platform: string;
  isDesktop: boolean;
  clearHistory?: () => void;
  getUpdateState?: () => Promise<DesktopUpdateState>;
  checkForUpdates?: () => Promise<DesktopUpdateState>;
  installUpdate?: () => Promise<void>;
  onUpdateStatus?: (callback: (state: DesktopUpdateState) => void) => () => void;
}

declare global {
  interface Window {
    desktopApp?: DesktopAppBridge;
  }
}

export {};
