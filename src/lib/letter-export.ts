import type { FormattedLetter } from "@/types/letter";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bodyToHtml(body: string): string {
  return escapeHtml(body)
    .split(/\n/)
    .map((line) => (line.trim() === "" ? "&nbsp;" : line))
    .join("<br />");
}

function buildPrintHtml(letter: FormattedLetter): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Unsent letter</title>
  <style>
    @page { margin: 2cm; }
    body {
      font-family: Georgia, "Times New Roman", serif;
      color: #1a1a1a;
      line-height: 1.75;
      max-width: 32rem;
      margin: 2rem auto;
    }
    .salutation {
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
    }
    .body {
      font-size: 1.05rem;
      white-space: pre-wrap;
    }
    .signature {
      margin-top: 2.5rem;
      font-style: italic;
      color: #555;
    }
    .footer {
      margin-top: 3rem;
      font-size: 0.7rem;
      color: #888;
      letter-spacing: 0.05em;
    }
  </style>
</head>
<body>
  <p class="salutation">${escapeHtml(letter.salutation)}</p>
  <div class="body">${bodyToHtml(letter.body)}</div>
  <p class="signature">${escapeHtml(letter.signature)}</p>
  <p class="footer">Never sent · Only yours</p>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;
}

export async function copyLetterText(plainText: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(plainText);
    return true;
  } catch {
    return false;
  }
}

export function exportLetterAsPdf(letter: FormattedLetter): boolean {
  if (typeof window === "undefined") return false;

  const html = buildPrintHtml(letter);
  const printWindow = window.open("", "_blank", "noopener,noreferrer");
  if (!printWindow) return false;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();
  return true;
}
