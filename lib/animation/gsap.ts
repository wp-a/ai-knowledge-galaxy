import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useEffect, useState } from "react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };

export function shouldAnimate() {
  const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";

  if (process.env.NODE_ENV === "test" || process.env.VITEST === "true" || /jsdom|node\.js/i.test(userAgent)) {
    return false;
  }

  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }

  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useShouldAnimate() {
  const [animate, setAnimate] = useState(() => shouldAnimate());

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setAnimate(shouldAnimate());
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return animate;
}

export const uiMotion = {
  ease: "power3.out" as const,
  easeSoft: "power2.out" as const,
  enter: 0.28,
  exit: 0.18,
  stagger: 0.04,
} as const;
