/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        background: "var(--eng-background)",
        foreground: "var(--eng-foreground)",
        card: {
          DEFAULT: "var(--eng-card)",
          foreground: "var(--eng-card-foreground)",
        },
        popover: {
          DEFAULT: "var(--eng-popover)",
          foreground: "var(--eng-popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--eng-primary)",
          foreground: "var(--eng-primary-foreground)",
        },
        muted: {
          DEFAULT: "var(--eng-muted)",
          foreground: "var(--eng-muted-foreground)",
        },
        border: "var(--eng-border)",
        input: "var(--eng-input)",
        ring: "var(--eng-ring)",
        // 品牌种子色（亮暗一致）
        "eng-blue": "#4F6EF7",
        "eng-coral": "#FF6B6B",
        "eng-yellow": "#FFD93D",
        "eng-green": "#6BCB77",
        "eng-purple": "#9B72F2",
        "eng-orange": "#FF9F43",
        "eng-teal": "#48DBFB",
        "eng-pink": "#FF6B9D",
      },
      borderRadius: {
        sm: "var(--eng-radius-sm)",
        md: "var(--eng-radius-md)",
        lg: "var(--eng-radius-lg)",
      },
      fontFamily: {
        display: ["Fredoka", "Nunito", "system-ui", "sans-serif"],
        sans: ["Nunito", "DM Sans", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "grow-bar": {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease both",
        "grow-bar": "grow-bar 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
