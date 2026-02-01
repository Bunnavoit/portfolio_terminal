export const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "contact",
  "clear",
  "theme",
  "whoami",
  "date",
  "gui",
  "powerby",
  "matrix",
];

export interface Theme {
  bg: string;
  text: string;
  dim: string;
  accent: string;
}

export const THEMES: Record<string, Theme> = {
  classic: {
    bg: "#0b0f0c",
    text: "#7CFF6B",
    dim: "#3d5c38",
    accent: "#e6e6e6",
  },
  amber: {
    bg: "#1a1200",
    text: "#ffb000",
    dim: "#5c4000",
    accent: "#ffe082",
  },
  cyberpunk: {
    bg: "#0d0221",
    text: "#00ff9f",
    dim: "#4d004d",
    accent: "#d600ff",
  },
  hacker: {
    bg: "#000000",
    text: "#00ff00",
    dim: "#003300",
    accent: "#ffffff",
  },
  dracula: {
    bg: "#282a36",
    text: "#f8f8f2",
    dim: "#6272a4",
    accent: "#ff79c6",
  },
  monokai: {
    bg: "#272822",
    text: "#f8f8f2",
    dim: "#75715e",
    accent: "#a6e22e",
  },
  solarized: {
    bg: "#002b36",
    text: "#839496",
    dim: "#586e75",
    accent: "#2aa198",
  },
  ocean: {
    bg: "#1b2b34",
    text: "#d8dee9",
    dim: "#65737e",
    accent: "#6699cc",
  },
  "retro-blue": {
    bg: "#0000AA",
    text: "#AAAAAA",
    dim: "#000088",
    accent: "#FFFFFF",
  },
  synthwave: {
    bg: "#2b213a",
    text: "#ff71ce",
    dim: "#5c4e70",
    accent: "#01cdfe",
  },
};
