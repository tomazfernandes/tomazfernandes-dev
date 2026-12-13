import { readFile } from "node:fs/promises";
import path from "node:path";

// Fonts for the share images (og.png), read from local files so the build
// never depends on reaching Google Fonts. Satori needs TTF/OTF, not WOFF2.
// Source Serif 4 stands in for Charter, which the site uses for titles.
// Both families are licensed under the SIL Open Font License 1.1.
const FONT_DIR = path.resolve(process.cwd(), "src/assets/og-fonts");

const FONTS = [
  { name: "Source Serif 4", file: "SourceSerif4-SemiBold.ttf", weight: 600 },
  { name: "Inter", file: "Inter-Regular.ttf", weight: 400 },
  { name: "Inter", file: "Inter-Medium.ttf", weight: 500 },
] as const;

export type OgFont = {
  name: string;
  data: Buffer;
  weight: 400 | 500 | 600;
  style: "normal";
};

let cache: Promise<OgFont[]> | undefined;

export default function loadOgFonts(): Promise<OgFont[]> {
  cache ??= Promise.all(
    FONTS.map(async ({ name, file, weight }) => ({
      name,
      data: await readFile(path.join(FONT_DIR, file)),
      weight,
      style: "normal" as const,
    }))
  );
  return cache;
}
