import type { StoreTheme } from "../types/store.ts";

export const DEFAULT_STORE_THEME: StoreTheme = {
  primary: "#173F35",
  accent: "#E9A23B",
  canvas: "#F7F6F0",
  surface: "#FFFFFF",
  surface_strong: "#FFFFFF",
  ink: "#1D2B26",
  muted: "#69766F",
  border: "#E3E8E1",
};

export function resolveStoreTheme(theme?: Partial<StoreTheme> | null): StoreTheme {
  const resolved = { ...DEFAULT_STORE_THEME };
  if (!theme) return resolved;

  (Object.keys(resolved) as (keyof StoreTheme)[]).forEach((key) => {
    const candidate = theme[key];
    if (typeof candidate === "string" && candidate.length <= 64 && CSS.supports("color", candidate)) {
      resolved[key] = candidate;
    }
  });

  return resolved;
}
