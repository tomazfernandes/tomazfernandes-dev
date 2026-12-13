import { createHash } from "node:crypto";

// LinkedIn and other link previews cache a share image by its URL, so a
// redesigned card at the same address keeps showing the old picture. The
// og:image URL therefore carries ?v=<hash> of everything that draws the
// cards (the template, the font loader and the card endpoints), plus the
// page's own title and description. A change to any of them gives a new URL.
const sources = import.meta.glob(
  [
    "./og-templates/*.js",
    "./loadOgFonts.ts",
    "./generateOgImages.ts",
    "../pages/**/*.png.ts",
  ],
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>;

const sourcesDigest = Object.keys(sources)
  .sort()
  .map(k => `${k}\n${sources[k]}`)
  .join("\n");

export function ogVersion(...pageInputs: (string | undefined)[]): string {
  return createHash("sha256")
    .update(sourcesDigest)
    .update(pageInputs.join("\n"))
    .digest("hex")
    .slice(0, 10);
}
