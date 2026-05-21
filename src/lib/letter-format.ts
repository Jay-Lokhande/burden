import type { FormattedLetter } from "@/types/letter";

export const LETTER_SIGNATURE = "— Unsaid";

export function buildLetterSalutation(recipient: string): string {
  const name = recipient.trim() || "you";
  return `Dear ${name},`;
}

export function formatLetter(
  recipient: string,
  body: string,
): FormattedLetter {
  const salutation = buildLetterSalutation(recipient);
  const normalizedBody = body.trim();
  const signature = LETTER_SIGNATURE;

  const plainText = [salutation, "", normalizedBody, "", signature].join("\n");

  return {
    salutation,
    body: normalizedBody,
    signature,
    recipient: recipient.trim() || "you",
    plainText,
  };
}
