export interface DesktopAppBridge {
  platform: string;
  isDesktop: boolean;
  clearHistory?: () => void;
}

declare global {
  interface Window {
    desktopApp?: DesktopAppBridge;
  }
}

export {};
