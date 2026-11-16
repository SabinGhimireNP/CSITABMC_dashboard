/**
 * Resolves a media file path returned by the Django backend into an absolute URL.
 *
 * The backend serves uploaded files (e.g. signatures) from /media/. DRF's
 * ImageField serializes to an absolute URL only when a `request` object is in
 * the serializer context. This helper ensures we always get a usable URL in
 * the browser regardless of whether the backend returned a relative or absolute
 * path.
 *
 * Usage:
 *   import { getMediaUrl } from "@/lib/media";
 *   <img src={getMediaUrl(initialData?.signature)} />
 */
const API_ORIGIN = (() => {
  const url = process.env.NEXT_PUBLIC_URL || "";
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
})();

/**
 * @param {string|null|undefined} path - Relative or absolute media path from the API.
 * @returns {string|null} Absolute URL ready to use as an `src`, or null if no path.
 */
export function getMediaUrl(path) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  // Relative path — prepend the API origin (scheme + host + port).
  return `${API_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
}
