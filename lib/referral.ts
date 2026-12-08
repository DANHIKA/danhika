export const REF_COOKIE = "ref_code";
export const REF_EXPIRY_DAYS = 30;

export function setRefCookie(code: string) {
  const expires = new Date(Date.now() + REF_EXPIRY_DAYS * 86400 * 1000).toUTCString();
  document.cookie = `${REF_COOKIE}=${encodeURIComponent(code)};expires=${expires};path=/;SameSite=Lax`;
}

export function getRefCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${REF_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]!) : null;
}
