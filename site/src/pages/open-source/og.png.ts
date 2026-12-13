import type { APIRoute } from "astro";
import { generateOgImage } from "@/utils/generateOgImages";

export const GET: APIRoute = async () => {
  const buffer = await generateOgImage(
    "Open-source work",
    "Spring Cloud AWS and Spring for Apache Kafka"
  );
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
