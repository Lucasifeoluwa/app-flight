import { cn } from '@/lib/utils';

type AirlineMarkProps = {
  code: string;
  className?: string;
};

/**
 * Airline logo tile. Uses initials as a stand-in until real logo assets
 * are wired (README §8.12: white tile, 1px border, radius-sm).
 */
const AirlineMark = ({ code, className }: AirlineMarkProps) => {
  return (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center rounded-sm border border-border bg-card text-[11px] font-medium text-muted-foreground',
        className,
      )}
      aria-hidden
    >
      {code}
    </span>
  );
};

export default AirlineMark;
