import Link from "next/link";

const LINK = /(\[[^\]]+\]\((?:\/[^)\s]*|https:\/\/[^)\s]+)\))/g;
const ONE = /^\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)$/;

/** Renders [label](/internal-path) and [label](https://source) inside plain copy as links. */
export function rich(text: string) {
  return text.split(LINK).map((part, i) => {
    const m = part.match(ONE);
    if (!m) return part;
    return m[2].startsWith("/")
      ? <Link key={i} href={m[2]}>{m[1]}</Link>
      : <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">{m[1]}</a>;
  });
}

/** Same text with link markup removed, for meta tags and JSON-LD. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g, "$1");
