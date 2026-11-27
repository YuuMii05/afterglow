/**
 * Sharing helpers. Afterglow never sends anything itself: every function here
 * either copies text or hands it to an app the user then chooses to send from.
 */

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export function canNativeShare(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

/** Opens the system share sheet. Resolves false if unavailable or dismissed. */
export async function nativeShare(text: string): Promise<boolean> {
  if (!canNativeShare()) return false;
  try {
    await navigator.share({ text });
    return true;
  } catch {
    return false;
  }
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function smsUrl(text: string): string {
  return `sms:?body=${encodeURIComponent(text)}`;
}
