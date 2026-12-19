import { useState, type ComponentProps, type ReactNode } from "react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

/** The toolbar dock's spring, so this grows the way the rest of the app moves. */
const SPRING = { type: "spring", stiffness: 360, damping: 30 } as const;

/** An icon that opens into its label on hover or keyboard focus, for controls
 *  that sit in a line of text and should not crowd it until reached for. */
export function RevealButton({
  icon,
  label,
  open = false,
  className,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}: Omit<ComponentProps<typeof Button>, "children" | "size"> & {
  icon: ReactNode;
  label: string;
  /** Held open, for a label that is reporting something (a run in progress). */
  open?: boolean;
}) {
  const [reached, setReached] = useState(false);
  const shown = open || reached;
  return (
    <Button
      {...props}
      size='xs'
      aria-label={label}
      // The band chip's 7 px sides, so the two read as one family in the list.
      className={cn("cursor-pointer gap-0 has-[>svg]:px-[7px]", className)}
      onMouseEnter={(event) => {
        setReached(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setReached(false);
        onMouseLeave?.(event);
      }}
      onFocus={(event) => {
        setReached(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setReached(false);
        onBlur?.(event);
      }}
    >
      {icon}
      <motion.span
        aria-hidden
        className='overflow-hidden whitespace-nowrap'
        initial={false}
        animate={{ width: shown ? "auto" : 0, opacity: shown ? 1 : 0 }}
        transition={{ width: SPRING, opacity: { duration: 0.15 } }}
      >
        <span className='pl-1.5'>{label}</span>
      </motion.span>
    </Button>
  );
}
