/** Text wrapped in [brackets] is a placeholder still waiting for real content. */
export const isPlaceholder = (s?: string | null) => !s || /^\s*\[.*\]\s*$/s.test(s);
export const stripBrackets = (s: string) => s.replace(/^\s*\[|\]\s*$/g, "");
export const hasContent = (s?: string | null) => !!s && s.trim().length > 0;

/** Turns https://open.spotify.com/playlist/ID?si=… into an embeddable URL. */
export function spotifyEmbed(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(playlist|album|track|artist)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?utm_source=generator&theme=0` : null;
}
