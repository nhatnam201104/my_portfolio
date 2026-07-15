import type { Config } from "tailwindcss";

/**
 * Design tokens live in app/styles/tokens.css as CSS custom properties.
 * Tailwind maps onto those variables so components never hard-code colors.
 */
export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "rgb(var(--c-surface) / <alpha-value>)",
          soft: "rgb(var(--c-surface-soft) / <alpha-value>)",
          raised: "rgb(var(--c-surface-raised) / <alpha-value>)",
        },
        heading: "rgb(var(--c-heading) / <alpha-value>)",
        body: "rgb(var(--c-body) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--c-accent) / <alpha-value>)",
          soft: "rgb(var(--c-accent) / 0.1)",
        },
        edge: "rgb(255 255 255 / 0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "Space Grotesk",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
      fontSize: {
        hero: ["clamp(2.5rem, 1.2rem + 5.5vw, 4.75rem)", { lineHeight: "1.05" }],
        "hero-sub": ["clamp(1.6rem, 1rem + 3vw, 3.25rem)", { lineHeight: "1.15" }],
        "section-title": ["clamp(1.5rem, 1.2rem + 1.4vw, 2rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        section: "clamp(5rem, 4rem + 5vw, 9rem)",
        header: "5rem",
      },
      maxWidth: {
        content: "72rem",
        prose: "42rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        card: "0 10px 30px -15px rgb(2 8 20 / 0.7)",
        "card-hover": "0 20px 40px -18px rgb(2 8 20 / 0.8)",
      },
    },
  },
  plugins: [],
} satisfies Config;
