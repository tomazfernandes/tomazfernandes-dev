import satori from "satori";
import { SITE } from "@/config";
import loadOgFonts from "../loadOgFonts";

// One share card for every page: accent bar, serif title, a short grey
// subtitle, and a footer with the author's name and the site's address.
// Colours follow the site's light palette.
const COLORS = {
  background: "#f6f3ec",
  text: "#1d1c19",
  accent: "#0d6b66",
  muted: "#5d5a52",
  rule: "#ddd6c8",
};

// Title size by length, so long titles wrap to at most three lines (four at
// the smallest sizes) and never push into the footer. Tuned for Source Serif 4
// SemiBold on a 1040px column.
function titleSize(title) {
  const n = title.length;
  if (n <= 20) return 92;
  if (n <= 36) return 80;
  if (n <= 56) return 70;
  if (n <= 80) return 62;
  if (n <= 110) return 54;
  return 46;
}

const el = (type, style, children) => ({ type, props: { style, children } });

export default async function card({ title, subtitle }) {
  const size = titleSize(title);
  const host = new URL(SITE.website).hostname;

  return satori(
    el(
      "div",
      {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: COLORS.background,
        padding: "76px 80px 64px",
        fontFamily: "Inter",
        color: COLORS.text,
      },
      [
        el("div", {
          width: 84,
          height: 6,
          background: COLORS.accent,
          borderRadius: 1,
        }),
        el(
          "div",
          {
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "center",
            paddingBottom: 24,
          },
          [
            el(
              "div",
              {
                display: "block",
                fontFamily: "Source Serif 4",
                fontWeight: 600,
                fontSize: size,
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
                lineClamp: size <= 54 ? 4 : 3,
              },
              title
            ),
            Array.isArray(subtitle)
              ? // Several short lines, each "lead · rest", the lead in the text colour.
                el(
                  "div",
                  {
                    display: "flex",
                    flexDirection: "column",
                    marginTop: size >= 80 ? 28 : 24,
                    fontSize: 30,
                    lineHeight: 1.45,
                    color: COLORS.muted,
                  },
                  subtitle.map(([lead, rest]) =>
                    el("div", { display: "flex" }, [
                      el("span", { color: COLORS.text, fontWeight: 500 }, lead),
                      el("span", { margin: "0 12px", color: COLORS.accent }, "·"),
                      el("span", {}, rest),
                    ])
                  )
                )
              : subtitle
              ? el(
                  "div",
                  {
                    display: "block",
                    marginTop: size >= 80 ? 28 : 24,
                    fontSize: 31,
                    lineHeight: 1.4,
                    color: COLORS.muted,
                    lineClamp: 2,
                  },
                  subtitle
                )
              : null,
          ].filter(Boolean)
        ),
        el(
          "div",
          {
            display: "flex",
            alignItems: "center",
            borderTop: `2px solid ${COLORS.rule}`,
            paddingTop: 26,
            fontSize: 26,
            fontWeight: 500,
          },
          [
            el("span", { color: COLORS.text }, SITE.author),
            el("span", { color: COLORS.muted, margin: "0 14px" }, "·"),
            el("span", { color: COLORS.accent }, host),
          ]
        ),
      ]
    ),
    {
      width: 1200,
      height: 630,
      embedFont: true,
      fonts: await loadOgFonts(),
    }
  );
}
