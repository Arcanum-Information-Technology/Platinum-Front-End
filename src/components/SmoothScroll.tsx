"use client";

export function scrollToPosition(top: number) {
  if (typeof window === "undefined") return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.scrollTo({
    top,
    behavior: prefersReducedMotion ? "instant" : "smooth",
  });
}

export default function SmoothScroll() {
  return null;
}
