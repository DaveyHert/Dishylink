// Clock with an up arrow: Lucide's clock-arrow-up (ISC) drawn at Phosphor
// regular's line weight (16 on its 256 grid is 1.5 on this 24 one), so it sits
// with the other toolbar icons. Phosphor has no such glyph.

export function UptimeIcon({
  size = 14,
  ...props
}: React.ComponentProps<"svg"> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={1.5}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      {...props}
    >
      <path d='M12 6v6l1.56.78' />
      <path d='M13.227 21.925a10 10 0 1 1 8.767-9.588' />
      <path d='m14 18 4-4 4 4' />
      <path d='M18 22v-8' />
    </svg>
  );
}
