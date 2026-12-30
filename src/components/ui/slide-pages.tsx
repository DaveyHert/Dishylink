// A page unmounts once it has slid away, so state it must keep belongs to the caller.

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { SLIDE_TRANSITION, slidIn, slidOut, useSlideFrame } from "./slideMotion";

interface Slide {
  back: boolean;
  reducedMotion: boolean;
}

const VARIANTS = {
  enter: ({ back, reducedMotion }: Slide) => slidOut(back ? "shallower" : "deeper", reducedMotion),
  shown: slidIn,
  exit: ({ back, reducedMotion }: Slide) => slidOut(back ? "deeper" : "shallower", reducedMotion),
};

function Page({ slide, children }: { slide: Slide; children: ReactNode }) {
  const present = useIsPresent();
  return (
    <motion.div
      data-slide-page={present ? "shown" : "leaving"}
      inert={!present}
      custom={slide}
      variants={VARIANTS}
      initial='enter'
      animate='shown'
      exit='exit'
      transition={SLIDE_TRANSITION}
      className={present ? undefined : "absolute inset-x-0 top-0"}
    >
      {children}
    </motion.div>
  );
}

export function SlidePages({
  pageKey,
  depth,
  className,
  children,
}: {
  pageKey: string;
  depth: number;
  /** Padding with an equal negative margin moves the clip out to the panel's edge. */
  className?: string;
  children: ReactNode;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const [shown, setShown] = useState({ pageKey, depth, back: false });
  if (shown.pageKey !== pageKey) setShown({ pageKey, depth, back: depth < shown.depth });
  const slide = { back: shown.back, reducedMotion };

  const frameRef = useSlideFrame({ pageKey, ...slide });

  return (
    <div ref={frameRef} className={className}>
      <div className='relative'>
        <AnimatePresence initial={false} custom={slide}>
          <Page key={pageKey} slide={slide}>
            {children}
          </Page>
        </AnimatePresence>
      </div>
    </div>
  );
}
