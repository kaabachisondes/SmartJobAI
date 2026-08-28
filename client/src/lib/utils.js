import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min, max) {
  const format = (value) => `€${Math.round(value / 1000)}k`;
  return `${format(min)} – ${format(max)}`;
}