import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Language } from "@/i18n/translations";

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

export type LocaleSlug = "gr" | "en";

export function localeSlugForLanguage(language: Language): LocaleSlug {
  return language === "el" ? "gr" : "en";
}

export function landingPathForLanguage(language: Language): string {
  return `/${localeSlugForLanguage(language)}`;
}

export function privacyPolicyPath(language: Language): string {
  return `/privacy-policy/${localeSlugForLanguage(language)}`;
}

export function termsOfServicePath(language: Language): string {
  return `/terms-of-service/${localeSlugForLanguage(language)}`;
}

// Returns the app URL based on selected language per product specification
// If language is Greek ("el"), go to /gr, otherwise go to /el
export function appUrlForLanguage(language: Language): string {
  return language === "el"
    ? "https://app.uprevue.com/gr"
    : "https://app.uprevue.com/el";
}
