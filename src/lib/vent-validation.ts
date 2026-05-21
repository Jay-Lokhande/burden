export function normalizeVentText(text: string): string {
  return text.trim();
}

export function isValidVentText(text: string): boolean {
  return normalizeVentText(text).length > 0;
}
