import { useEffect } from "react";

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, unknown>) => void };
  }
}

type Pending = [name: string, data?: Record<string, unknown>];

const pending: Pending[] = [];
let waiting = false;

/** The Umami script loads with `defer`, so early events wait for it (up to 10 s) instead of being lost. */
function flushWhenReady() {
  if (waiting) return;
  waiting = true;
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (window.umami) {
      pending.splice(0).forEach(([name, data]) => window.umami?.track(name, data));
    } else if (tries < 20) {
      return;
    } else {
      pending.length = 0;
    }
    window.clearInterval(timer);
    waiting = false;
  }, 500);
}

/** Umami custom event. Queued while the script is still loading; dropped if it is blocked or offline. */
export function track(name: string, data?: Record<string, unknown>) {
  if (window.umami) {
    window.umami.track(name, data);
    return;
  }
  pending.push([name, data]);
  flushWhenReady();
}

/**
 * Sends one `section_view` event per section per page load, when the top of the
 * section reaches the middle of the screen. Shows how far visitors read before they leave.
 */
export function useSectionViews(sections: Record<string, string>) {
  useEffect(() => {
    const seen = new Set<string>();
    const names = new Map<Element, string>();
    Object.entries(sections).forEach(([name, selector]) => {
      const el = document.querySelector(selector);
      if (el) names.set(el, name);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const name = names.get(entry.target);
          if (!entry.isIntersecting || !name || seen.has(name)) return;
          seen.add(name);
          observer.unobserve(entry.target);
          track("section_view", { section: name });
        });
      },
      { rootMargin: "0px 0px -50% 0px" }
    );
    names.forEach((_, el) => observer.observe(el));
    return () => observer.disconnect();
    // The section map is static per page, so it is read once on mount.
  }, []);
}
