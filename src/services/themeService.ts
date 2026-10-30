export type Theme = "default" | "inverted";

const STORAGE_KEY = "theme";

export function getTheme(): Theme {
  if (typeof window === "undefined") return "default";
  return localStorage.getItem(STORAGE_KEY) === "inverted"
    ? "inverted"
    : "default";
}

export function applyTheme(theme: Theme) {
  if (theme === "inverted") {
    document.documentElement.dataset.theme = "inverted";
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function setTheme(theme: Theme) {
  localStorage.setItem(STORAGE_KEY, theme);
  applyTheme(theme);
}

// Runs before hydration to avoid a flash of the wrong theme.
export const themeInitScript = `try{if(localStorage.getItem("${STORAGE_KEY}")==="inverted"){document.documentElement.dataset.theme="inverted"}}catch(e){}`;
