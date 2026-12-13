import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import { SITE } from "@/config";
import card from "./og-templates/card";

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImage(
  title: string,
  subtitle?: string | [string, string][]
) {
  const svg = await card({ title, subtitle });
  return svgBufferToPngBuffer(svg);
}

export function generateOgImageForPost(post: CollectionEntry<"blog">) {
  return generateOgImage(post.data.title, post.data.description);
}

export function generateOgImageForSite() {
  return generateOgImage(SITE.title, SITE.tagline);
}
