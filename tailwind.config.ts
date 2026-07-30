import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // لوحة "غرفة العرض": أسود مائل للأزرق، نحاس، وأزرق بارد للبيانات
        ink: "#0A0C10",
        panel: "#12151C",
        line: "#1E232D",
        bone: "#EDE7DA",
        brass: "#C8A45D",
        glow: "#F0D28C",
        dailies: "#6E8CA8",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        slate: "0.28em",
      },
      maxWidth: {
        gate: "88rem",
      },
      transitionTimingFunction: {
        gate: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        sweep: {
          "0%":   { transform: "translateX(-12%) rotate(8deg)", opacity: "0.22" },
          "50%":  { transform: "translateX(12%) rotate(8deg)",  opacity: "0.40" },
          "100%": { transform: "translateX(-12%) rotate(8deg)", opacity: "0.22" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "48%": { opacity: "0.93" },
          "52%": { opacity: "0.99" },
        },
        riseIn: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          from: { transform: "translateX(0)" },
          to:   { transform: "translateX(-50%)" },
        },
      },
      animation: {
        sweep: "sweep 14s ease-in-out infinite",
        flicker: "flicker 6s ease-in-out infinite",
        riseIn: "riseIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        drift: "drift 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
