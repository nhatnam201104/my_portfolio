import { useEffect, useState } from "react";

const DEFAULT_THRESHOLD_PX = 24;

/**
 * Returns true once the page has scrolled past the threshold —
 * used by the header to switch to its solid background.
 */
export function useScrolled(thresholdPx: number = DEFAULT_THRESHOLD_PX): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > thresholdPx);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [thresholdPx]);

  return isScrolled;
}
