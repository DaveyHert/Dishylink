/** Rounded to one decimal, so the stars are filled to the number printed beside them. */
export const starFill = (average: number) => `${Math.round(average * 10) * 2}%`;

/** Longer quotes are set smaller, so they all fit the space above the tiles. */
export const quoteSize = (text: string) =>
  text.length <= 170
    ? "text-[clamp(1.3rem,1.05rem+0.8vw,1.7rem)] leading-[1.35]"
    : text.length <= 300
      ? "text-[clamp(1.15rem,0.95rem+0.6vw,1.45rem)] leading-[1.4]"
      : "text-[clamp(1.05rem,0.9rem+0.4vw,1.25rem)] leading-[1.45]";
