import { useCallback, useLayoutEffect, useRef } from "react";
import { animate } from "motion/react";

const DURATION_S = 0.4;
const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

export const SLIDE_TRANSITION = { duration: DURATION_S, ease: EASE };

export const slidOut = (side: "deeper" | "shallower", reducedMotion: boolean) => ({
  x: reducedMotion ? "0%" : side === "deeper" ? "100%" : "-100%",
  opacity: 0,
});
export const slidIn = { x: "0%", opacity: 1 };

function scrollParent(element: HTMLElement): HTMLElement | null {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    const { overflowY } = getComputedStyle(parent);
    if (overflowY === "auto" || overflowY === "scroll") return parent;
  }
  return null;
}

/** The page to size to is found by its `data-slide-page='shown'`. */
export function useSlideFrame({
  pageKey,
  back,
  reducedMotion,
}: {
  pageKey: string;
  back: boolean;
  reducedMotion: boolean;
}) {
  const frameRef = useRef<HTMLElement | null>(null);
  const frameHeight = useRef(0);
  const settledKey = useRef(pageKey);
  const scrollPositions = useRef(new Map<string, number>());

  // Not an effect: a dialog mounts its content after the first effects have run.
  const attachFrame = useCallback((frame: HTMLElement | null) => {
    frameRef.current = frame;
    if (!frame) return;
    const measure = () => {
      frameHeight.current = frame.offsetHeight;
    };
    // Measured now as well: a page can open before the observer first reports.
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => {
      observer.disconnect();
      frameRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const leavingKey = settledKey.current;
    if (!frame || leavingKey === pageKey) return;
    settledKey.current = pageKey;

    // Must come before scrollTop is read, which a shorter page would clamp.
    const from = frameHeight.current;
    frame.style.height = `${from}px`;
    frame.style.overflow = "clip";
    const scroller = scrollParent(frame);
    if (scroller) scrollPositions.current.set(leavingKey, scroller.scrollTop);
    const scrollTo = back ? (scrollPositions.current.get(pageKey) ?? 0) : 0;
    if (scroller) scroller.scrollTop = scrollTo;

    const release = () => {
      frame.style.height = "";
      frame.style.overflow = "";
      if (scroller && scroller.scrollTop < scrollTo) scroller.scrollTop = scrollTo;
    };
    const page = frame.querySelector<HTMLElement>("[data-slide-page='shown']");
    const controls = animate(0, 1, {
      duration: reducedMotion ? 0 : DURATION_S,
      ease: EASE,
      onUpdate: (progress) => {
        const to = page?.offsetHeight ?? from;
        frame.style.height = `${from + (to - from) * progress}px`;
      },
      onComplete: release,
    });
    return () => {
      controls.stop();
      release();
    };
  }, [pageKey, back, reducedMotion]);

  return attachFrame;
}
