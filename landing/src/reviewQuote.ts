/** Always up to the next tenth: 4.91 is 5.0, and only 4.9 itself is 4.9. The margin keeps
 *  a 4.9 that adds up to 4.9000000001 from counting as more. */
export const shownRating = (average: number) => Math.ceil(average * 10 - 1e-6) / 10;

/** The stars are filled to the number printed beside them. */
export const starFill = (average: number) => `${Math.round(shownRating(average) * 20)}%`;

/** Longer quotes are set smaller, so they all fit the space above the tiles. */
export const quoteSize = (text: string) =>
  text.length <= 170
    ? "text-[clamp(1.3rem,1.05rem+0.8vw,1.7rem)] leading-[1.35]"
    : text.length <= 300
      ? "text-[clamp(1.15rem,0.95rem+0.6vw,1.45rem)] leading-[1.4]"
      : "text-[clamp(1.05rem,0.9rem+0.4vw,1.25rem)] leading-[1.45]";
