/**
 * Copy text in both secure and local development contexts.
 * Clipboard API is unavailable in some HTTP/PWA webviews, so retain a
 * standards-compatible textarea fallback for those browsers.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
  const clipboard = typeof navigator !== "undefined" ? navigator.clipboard : undefined;
  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(text);
      return;
    } catch {
      // Fall through to the legacy path when permission or secure context blocks it.
    }
  }

  if (typeof document === "undefined") throw new Error("Clipboard is unavailable");
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);
  try {
    if (typeof document.execCommand !== "function" || !document.execCommand("copy")) throw new Error("Copy command was rejected");
  } finally {
    textarea.remove();
  }
}
