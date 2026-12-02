import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

// Palette follows the Starlight Galaxy theme (dark). The page is dark-only.
const config = defineConfig({
  globalCss: {
    html: { colorPalette: "accent" },
    body: { bg: "bg", color: "fg" },
    "::selection": { bg: "accent.800" },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Inter', ui-sans-serif, system-ui, sans-serif" },
        body: { value: "'Inter', ui-sans-serif, system-ui, sans-serif" },
        mono: { value: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" },
      },
      colors: {
        accent: {
          50: { value: "#eef1ff" },
          100: { value: "#dfe5ff" },
          200: { value: "#b6c4fb" },
          300: { value: "#8fa3ff" },
          400: { value: "#6680ff" },
          500: { value: "#4d6bff" },
          600: { value: "#3352e6" },
          700: { value: "#2840b3" },
          800: { value: "#1f3180" },
          900: { value: "#16224f" },
          950: { value: "#0d1430" },
        },
      },
    },
    semanticTokens: {
      colors: {
        accent: {
          solid: { value: "{colors.accent.400}" },
          contrast: { value: "#010319" },
          fg: { value: "{colors.accent.200}" },
          muted: { value: "{colors.accent.900}" },
          subtle: { value: "{colors.accent.950}" },
          emphasized: { value: "{colors.accent.800}" },
          focusRing: { value: "{colors.accent.400}" },
        },
        bg: {
          DEFAULT: { value: "#17181c" },
          subtle: { value: "#1c1e23" },
          muted: { value: "#23262e" },
          emphasized: { value: "#2c3139" },
          panel: { value: "#1b1d22" },
          sunken: { value: "#0d1117" },
        },
        fg: {
          DEFAULT: { value: "#d0d0d5" },
          muted: { value: "#a1a5ae" },
          subtle: { value: "#737884" },
          strong: { value: "#ffffff" },
        },
        border: {
          DEFAULT: { value: "#2a2e36" },
          muted: { value: "#23262d" },
          subtle: { value: "#1f2228" },
          emphasized: { value: "#3a3f4a" },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
