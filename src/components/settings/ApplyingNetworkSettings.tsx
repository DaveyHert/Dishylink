// What the panel shows while the router reloads its WiFi after a networks write.
//
// Driven by a clock, never by asking the router: it is a small embedded box that
// has rebooted under ordinary load, and mid-reload is the worst moment to add any.
// The config is read once, when the window closes.

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/** How long the official app tells people the reload takes. */
export const WIFI_RELOAD_SECONDS = 45;

const TICK_COUNT = 60;
const TRAIL_PERIOD_MS = 1_400;
const RING_SIZE = 216;
const OUTER_RADIUS = 100;
const TICK_LENGTH = 15;

export function ApplyingNetworkSettings({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const [startedAt] = useState(() => Date.now());
  const [elapsedMs, setElapsedMs] = useState(0);
  const finished = useRef(false);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setElapsedMs(elapsed);
      if (elapsed >= WIFI_RELOAD_SECONDS * 1_000 && !finished.current) {
        finished.current = true;
        window.clearInterval(intervalId);
        onDoneRef.current();
      }
    }, 250);
    return () => window.clearInterval(intervalId);
  }, [startedAt]);

  const progress = Math.min(1, elapsedMs / (WIFI_RELOAD_SECONDS * 1_000));
  const secondsLeft = Math.max(0, Math.ceil(WIFI_RELOAD_SECONDS - elapsedMs / 1_000));
  const ticksDone = Math.floor(progress * TICK_COUNT);
  const center = RING_SIZE / 2;

  return (
    <Dialog open onOpenChange={() => {}}>
      <DialogContent
        showCloseButton={false}
        onEscapeKeyDown={(event) => event.preventDefault()}
        onPointerDownOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
        className='glass-panel justify-items-center gap-5 py-9 sm:max-w-sm'
        overlayClassName='bg-black/45 backdrop-blur-[3px]'
      >
        <DialogHeader className='items-center text-center sm:text-center'>
          <DialogTitle className='text-[20px] leading-snug'>
            {t("networks.applyingTitle")}
          </DialogTitle>
          <DialogDescription className='max-w-[17rem] text-[13px] leading-relaxed'>
            {t("networks.applyingBody", { seconds: WIFI_RELOAD_SECONDS })}
          </DialogDescription>
        </DialogHeader>

        <div
          className='relative grid place-items-center'
          style={{ width: RING_SIZE, height: RING_SIZE }}
          role='progressbar'
          aria-valuemin={0}
          aria-valuemax={WIFI_RELOAD_SECONDS}
          aria-valuenow={WIFI_RELOAD_SECONDS - secondsLeft}
          aria-label={t("networks.applyingTitle")}
        >
          <svg
            width={RING_SIZE}
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            className='absolute inset-0'
            aria-hidden
          >
            {Array.from({ length: TICK_COUNT }, (_, index) => {
              const angle = (index / TICK_COUNT) * 2 * Math.PI - Math.PI / 2;
              const innerRadius = OUTER_RADIUS - TICK_LENGTH;
              const done = index < ticksDone;
              return (
                <line
                  key={index}
                  x1={center + innerRadius * Math.cos(angle)}
                  y1={center + innerRadius * Math.sin(angle)}
                  x2={center + OUTER_RADIUS * Math.cos(angle)}
                  y2={center + OUTER_RADIUS * Math.sin(angle)}
                  strokeWidth={3.5}
                  strokeLinecap='round'
                  className={`${done ? "stroke-ink" : "stroke-ink/30"} [animation:tick-trail_var(--trail)_linear_infinite] transition-[stroke] duration-500 motion-reduce:[animation:none]`}
                  style={
                    {
                      "--trail": `${TRAIL_PERIOD_MS}ms`,
                      animationDelay: `${((index - TICK_COUNT) * TRAIL_PERIOD_MS) / TICK_COUNT}ms`,
                    } as CSSProperties
                  }
                />
              );
            })}
          </svg>
          <div className='flex flex-col items-center'>
            <span className='font-mono text-[46px] leading-none font-semibold text-foreground tabular-nums'>
              {secondsLeft}
            </span>
            <span className='mt-1.5 text-[12px] tracking-wide text-muted-foreground'>
              {t("networks.seconds")}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
