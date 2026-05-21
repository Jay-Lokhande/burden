export const PRIVACY_MODE_STORAGE_KEY = "kuch_privacy_mode";

export const QUICK_EXIT_URL = "https://www.google.com/";

export function isPrivacyModeEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(PRIVACY_MODE_STORAGE_KEY) === "true";
}

export function setPrivacyModeEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PRIVACY_MODE_STORAGE_KEY, enabled ? "true" : "false");
}

export function applyPrivacyModeToDocument(enabled: boolean): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.privacy = enabled ? "true" : "false";
}

export function quickExitToSafePage(): void {
  if (typeof window === "undefined") return;
  window.open(QUICK_EXIT_URL, "_blank", "noopener,noreferrer");
}
