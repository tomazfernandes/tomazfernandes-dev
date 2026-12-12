import type { APIRoute } from "astro";
import type { CollectionEntry } from "astro:content";
import { generateOgImageForPost } from "@/utils/generateOgImages";
import { SITE } from "@/config";

// The Spring Cloud AWS page is not a post, but its share card uses the
// post template so it matches how posts look when shared.
export const GET: APIRoute = async () => {
  const card = {
    data: { title: "Open-source work: Spring Cloud AWS and Spring Kafka", author: SITE.author },
  } as CollectionEntry<"blog">;
  const buffer = await generateOgImageForPost(card);
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
