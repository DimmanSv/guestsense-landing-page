import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Returns the correct app URL depending on environment
export function appUrl(): string {
  const envUrl = (import.meta.env?.VITE_APP_URL as string | undefined)?.trim();
  if (!envUrl) return "http://localhost:8081/";
  const hasProtocol = /^https?:\/\//i.test(envUrl);
  return hasProtocol ? envUrl : `https://${envUrl.replace(/^\/+/, "")}`;
}
