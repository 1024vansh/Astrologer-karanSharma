/** Extracts the 11-char video ID from any common YouTube URL format. */
export function getYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  try {
    const u = new URL(trimmed);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    if (host === "youtu.be") return clean(u.pathname.slice(1));
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = u.searchParams.get("v");
      if (v) return clean(v);
      const m = u.pathname.match(/\/(?:embed|shorts|live|v)\/([^/?#]+)/);
      if (m) return clean(m[1]);
    }
  } catch {
    /* not a URL */
  }
  return null;
}

function clean(id: string): string | null {
  const m = id.match(/^[\w-]{11}/);
  return m ? m[0] : null;
}
