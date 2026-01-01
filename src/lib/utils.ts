import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Returns the correct app URL depending on environment
export function appUrl(): string {
  const envUrl = (import.meta.env?.VITE_APP_URL as string | undefined)?.trim();
  return envUrl || "http://localhost:8081/";
}
