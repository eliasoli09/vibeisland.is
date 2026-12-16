import type { KitSpec } from "./clubs";

const BODY = "M33 13 L22 18 L22 90 Q50 95 78 90 L78 18 L67 13 Q50 26 33 13 Z";
const LEFT = "M33 13 L14 22 Q10 24 8 30 L2 48 L17 54 L24 40 L24 17 Z";
const RIGHT = "M67 13 L86 22 Q90 24 92 30 L98 48 L83 54 L76 40 L76 17 Z";
const SHAPE = "M33 13 L14 22 Q10 24 8 30 L2 48 L17 54 L22 44 L22 90 Q50 95 78 90 L78 44 L83 54 L98 48 L92 30 Q90 24 86 22 L67 13 Q50 26 33 13 Z";

function pattern({ second, pattern: kind }: KitSpec): string {
  if (!second) return "";
  const rect = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${second}"/>`;
  switch (kind) {
    case "stripes": return [26, 42, 58, 74].map((x) => rect(x - 1, 8, 8, 90)).join("");
    case "hoops": return [24, 44, 64, 84].map((y) => rect(0, y, 100, 10)).join("");
    case "halves": return rect(50, 0, 50, 100);
    case "quarters": return rect(50, 0, 50, 52) + rect(0, 52, 50, 50);
    case "band": return rect(0, 37, 100, 13);
    default: return "";
  }
}

/** Inner SVG of a shirt on a 0 0 100 100 canvas. One source for the page and the share images. */
export function kitMarkup(id: string, kit: KitSpec): string {
  const sleeve = kit.sleeve ?? kit.base;
  const trim = kit.trim ?? "#ffffff";
  const hoops = kit.pattern === "hoops" && !kit.sleeve;
  return (
    `<defs><clipPath id="b-${id}"><path d="${BODY}"/></clipPath><clipPath id="s-${id}"><path d="${LEFT}"/><path d="${RIGHT}"/></clipPath></defs>` +
    `<path d="${LEFT}" fill="${sleeve}"/><path d="${RIGHT}" fill="${sleeve}"/>` +
    (hoops ? `<g clip-path="url(#s-${id})">${pattern(kit)}</g>` : "") +
    `<path d="${BODY}" fill="${kit.base}"/><g clip-path="url(#b-${id})">${pattern(kit)}` +
    `<path d="M22 60 Q36 72 34 96 L22 96 Z M78 52 Q66 70 70 96 L78 96 Z" fill="#000" opacity=".09"/></g>` +
    `<path d="M3.5 44.5 L18.6 50.6 M96.5 44.5 L81.4 50.6" stroke="${trim}" stroke-width="3.4"/>` +
    `<path d="M33 13 Q50 26 67 13" fill="none" stroke="${trim}" stroke-width="5"/>` +
    `<path d="M22 44 L24 34 M78 44 L76 34" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/>` +
    `<path d="${SHAPE}" fill="none" stroke="#10231d" stroke-width="2" stroke-linejoin="round"/>`
  );
}

export const kitDataUri = (id: string, kit: KitSpec) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400">${kitMarkup(id, kit)}</svg>`)}`;
