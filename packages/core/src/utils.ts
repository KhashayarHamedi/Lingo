import type { SourceType } from "./types";

const YOUTUBE_REGEX =
  /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)[\w-]+/i;
const MEDIUM_REGEX = /^(https?:\/\/)?(www\.)?medium\.com\/[\w./-]+/i;

export function detectSourceType(url: string): SourceType | null {
  if (YOUTUBE_REGEX.test(url)) return "youtube";
  if (MEDIUM_REGEX.test(url)) return "medium";
  return null;
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
