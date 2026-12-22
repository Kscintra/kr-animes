// Backend API base resolution for KR animes.
//
// Supports:
//   - VITE_BACKEND_URL: plain backend origin (e.g. https://kr-animes-backend.onrender.com)
//   - VITE_BACKEND_HOST_B64: base64-encoded backend hostname (legacy compat)
//   - VITE_PLAYBACK_HOST_B64: base64-encoded playback hostname (legacy compat)
//
// In development, Vite proxies /api/v1/* same-origin so localhost works cleanly.
// In production (Vercel), requests go directly to the configured backend URL.
const safeB64 = (value: string): string => {
  try {
    return atob(value.trim());
  } catch {
    return '';
  }
};

const normalizeBase = (raw: string): string => {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

const plainBackendUrl = (import.meta.env.VITE_BACKEND_URL as string | undefined) || '';
const backendHostB64 =
  (import.meta.env.VITE_BACKEND_HOST_B64 as string | undefined) ||
  (import.meta.env.VITE_PLAYBACK_HOST_B64 as string | undefined) ||
  '';

const resolvedBackend = plainBackendUrl
  ? normalizeBase(plainBackendUrl)
  : backendHostB64
    ? normalizeBase(safeB64(backendHostB64))
    : '';

const configuredApiBase = import.meta.env.DEV ? '' : resolvedBackend;

const secureApiBase =
  typeof window !== 'undefined' && window.location.protocol === 'https:'
    ? configuredApiBase.replace(/^http:\/\//i, 'https://')
    : configuredApiBase;

/**
 * '' = same-origin fallback (development or when no backend env is set).
 * Production templates use `${API_BASE}/api/v1/...`, which resolves to an
 * absolute backend URL when VITE_BACKEND_URL or VITE_BACKEND_HOST_B64 is set.
 */
export const API_BASE = secureApiBase;

// PLAYBACK BASE — where k-links (`/api/v1/proxy?k=...`) and proxied media
// resolve. Falls back to API_BASE when no separate playback host is set.
const plainPlaybackUrl = (import.meta.env.VITE_PLAYBACK_URL as string | undefined) || '';
const playbackHostB64 =
  (import.meta.env.VITE_PLAYBACK_HOST_B64 as string | undefined) || '';

const resolvedPlayback = plainPlaybackUrl
  ? normalizeBase(plainPlaybackUrl)
  : playbackHostB64
    ? normalizeBase(safeB64(playbackHostB64))
    : resolvedBackend;

const configuredPlaybackBase = resolvedPlayback;

const securePlaybackBase =
  typeof window !== 'undefined' && window.location.protocol === 'https:'
    ? configuredPlaybackBase.replace(/^http:\/\//i, 'https://')
    : configuredPlaybackBase;

export const PLAYBACK_BASE = securePlaybackBase;

/**
 * Prefix a relative API/playback URL with the playback base. Absolute URLs
 * pass through untouched; with no override configured this is an identity
 * function (same-origin playback).
 */
export function playbackUrl(url: string): string {
  const base = PLAYBACK_BASE || API_BASE;
  if (!url || !base) return url;
  if (API_BASE && url.startsWith(`${API_BASE}/api/v1/`) && base !== API_BASE) {
    return base + url.slice(API_BASE.length);
  }
  if (url.startsWith('/api/v1/') || url.startsWith('/ani/v1/')) {
    return base + url;
  }
  return url;
}
