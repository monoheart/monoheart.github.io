import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
}

export function readingTime(content: string) {
  const textOnly = content.replace(/<[^>]+>/g, "").replace(/[#*_`>\-\[\]()]/g, "");
  const cjkCount = (textOnly.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = textOnly
    .replace(/[\u4e00-\u9fff]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil((cjkCount + latinWords) / 350));
  return `约 ${minutes} 分钟阅读`;
}
