// The settings stay mounted behind an open page: the router tab holds a network
// change it still has to confirm, and would lose it by unmounting.

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SLIDE_TRANSITION, slidIn, slidOut, useSlideFrame } from "@/components/ui/slideMotion";
import { ChevronLeftIcon } from "../../assets/icons/ChevronLeftIcon";
import { CloseButton } from "./settingsChrome";

interface OpenPage {
  title: string;
  busy: boolean;
  onBack: () => void;
}

const PagesContext = createContext<{
  slot: HTMLElement | null;
  setPage: (page: OpenPage | null) => void;
} | null>(null);

/** Needs an AnimatePresence around it to slide away. */
export function SettingsPage({
  title,
  busy = false,
  onBack,
  children,
}: {
  title: string;
  busy?: boolean;
  onBack: () => void;
  children: ReactNode;
}) {
  const pages = useContext(PagesContext);
  const slot = pages?.slot ?? null;
  const setPage = pages?.setPage;
  const present = useIsPresent();
  const reducedMotion = useReducedMotion() ?? false;
  const pageRef = useRef<HTMLDivElement>(null);

  const latestOnBack = useRef(onBack);
  useEffect(() => {
    latestOnBack.current = onBack;
  });

  // The row that opened the page goes inert, so focus moves here and back after.
  useLayoutEffect(() => {
    if (!present) return;
    const opener = document.activeElement;
    pageRef.current?.focus({ preventScroll: true });
    return () => {
      window.setTimeout(() => {
        if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      });
    };
  }, [present]);

  useLayoutEffect(() => {
    if (!present) return;
    setPage?.({ title, busy, onBack: () => latestOnBack.current() });
    return () => setPage?.(null);
  }, [setPage, present, title, busy]);

  if (!slot) return null;
  return createPortal(
    <motion.div
      ref={pageRef}
      tabIndex={-1}
      data-slide-page={present ? "shown" : "leaving"}
      inert={!present}
      initial={slidOut("deeper", reducedMotion)}
      animate={slidIn}
      exit={slidOut("deeper", reducedMotion)}
      transition={SLIDE_TRANSITION}
      className={`thin-scroll flex max-h-[74vh] flex-col gap-4 overflow-y-auto px-5 pt-1.5 pb-6 outline-none ${
        present ? "" : "absolute inset-x-0 top-0"
      }`}
    >
      {children}
    </motion.div>,
    slot,
  );
}

export function SettingsDialog({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const reducedMotion = useReducedMotion() ?? false;
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [page, setPage] = useState<OpenPage | null>(null);
  const [context, setContext] = useState({ slot, setPage });
  if (context.slot !== slot) setContext({ slot, setPage });

  const open = page !== null;
  const frameRef = useSlideFrame({
    pageKey: open ? "page" : "settings",
    back: !open,
    reducedMotion,
  });

  return (
    <Dialog
      open
      onOpenChange={(stillOpen) => {
        if (stillOpen || page?.busy) return;
        // Escape or a click outside leaves the page first, then settings.
        if (page) page.onBack();
        else onClose();
      }}
    >
      <DialogContent className='max-w-md bg-card border-border p-0 gap-0' showCloseButton={false}>
        <DialogHeader className='flex flex-row items-center gap-1.5 px-5 pt-[12px] pb-1 text-left'>
          {page && (
            <button
              type='button'
              aria-label={t("common.back")}
              disabled={page.busy}
              onClick={page.onBack}
              className='-ml-2 inline-flex h-7 w-7 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-ink-secondary transition-colors hover:bg-[color-mix(in_srgb,var(--ink)_8%,var(--surface))] hover:text-ink disabled:cursor-default disabled:opacity-40'
            >
              <ChevronLeftIcon />
            </button>
          )}
          <DialogTitle className='mr-auto min-w-0 truncate py-1 text-[17px] font-semibold tracking-[0.01em]'>
            {page?.title ?? t("common.settings")}
          </DialogTitle>
          {!page?.busy && <CloseButton onClick={onClose} />}
        </DialogHeader>

        <div ref={frameRef} className={open ? "overflow-clip" : undefined}>
          <div className='relative'>
            <motion.div
              data-slide-page={open ? "leaving" : "shown"}
              inert={open}
              initial={false}
              animate={open ? slidOut("shallower", reducedMotion) : slidIn}
              transition={SLIDE_TRANSITION}
              className={open ? "absolute inset-x-0 top-0" : undefined}
            >
              <PagesContext value={context}>{children}</PagesContext>
            </motion.div>
            <div ref={setSlot} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
