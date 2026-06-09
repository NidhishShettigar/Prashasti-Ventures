import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const KEY = "home_scroll_y";
const TARGET_KEY = "home_scroll_target";

/**
 * Saves the homepage scroll position when navigating away from "/",
 * restores it (or scrolls to a target section) when returning to "/",
 * and scrolls sub-pages to top on mount.
 */
const ScrollMemory = () => {
  const location = useLocation();
  const lastY = useRef(0);

  // Track scroll while on home, save when leaving.
  useEffect(() => {
    if (location.pathname !== "/") {
      // sub-page: jump to top
      window.scrollTo(0, 0);
      return;
    }
    const onScroll = () => {
      lastY.current = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      sessionStorage.setItem(KEY, String(lastY.current));
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.pathname]);

  // On entering home, restore or scroll to requested target.
  useEffect(() => {
    if (location.pathname !== "/") return;
    const target = sessionStorage.getItem(TARGET_KEY);
    if (target) {
      sessionStorage.removeItem(TARGET_KEY);
      sessionStorage.removeItem(KEY);
      requestAnimationFrame(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return;
    }
    const y = sessionStorage.getItem(KEY);
    if (y !== null) {
      sessionStorage.removeItem(KEY);
      const n = Number(y);
      // Two frames to let layout settle.
      requestAnimationFrame(() => requestAnimationFrame(() => window.scrollTo(0, n)));
    }
  }, [location.pathname]);

  return null;
};

export default ScrollMemory;