import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563EB",
          cyan: "#06B6D4",
          violet: "#8B5CF6",
          ink: "#0F172A",
          cloud: "#F8FAFC"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(37, 99, 235, 0.16)",
        card: "0 18px 60px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at 15% 15%, rgba(37, 99, 235, 0.16), transparent 32%), radial-gradient(circle at 85% 10%, rgba(6, 182, 212, 0.18), transparent 30%), radial-gradient(circle at 50% 85%, rgba(139, 92, 246, 0.14), transparent 36%)"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        }
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "gradient-shift": "gradientShift 14s ease infinite",
        float: "float 7s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
