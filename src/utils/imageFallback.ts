const FALLBACK_EXTENSIONS = ['.jpeg', '.jpg', '.JPEG', '.JPG', '.png', '.webp'];

/**
 * Given the current failed image src and its original configured src,
 * returns the next alternate extension URL to try, or null when exhausted.
 */
export function getNextImageFallback(
  currentSrc: string,
  originalSrc: string
): string | null {
  const match = originalSrc.match(/^(.*?)(\.[a-zA-Z0-9]+)$/);
  if (!match) return null;

  const base = match[1];
  const origExt = match[2];
  const candidates = FALLBACK_EXTENSIONS.filter((ext) => ext !== origExt);

  if (currentSrc === originalSrc) {
    return `${base}${candidates[0]}`;
  }

  const currentExt = currentSrc.slice(base.length);
  const idx = candidates.indexOf(currentExt);
  if (idx >= 0 && idx + 1 < candidates.length) {
    return `${base}${candidates[idx + 1]}`;
  }

  return null;
}
