export type Theme = "system" | "light" | "dark";

export const isTheme = (value: string): value is Theme =>
  value === "system" || value === "light" || value === "dark";

export interface Settings {
  theme: Theme;
}
