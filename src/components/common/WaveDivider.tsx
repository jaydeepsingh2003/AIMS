import { cn } from '../../lib/utils';

interface WaveDividerProps {
  fillClass?: string;
  bgClass?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Organic SVG wave divider for smooth transitions between alternating sections.
 */
export function WaveDivider({
  fillClass = 'text-white',
  bgClass = 'bg-transparent',
  flip = false,
  className,
}: WaveDividerProps) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden leading-[0] select-none pointer-events-none',
        bgClass,
        flip && 'rotate-180',
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn('w-full h-7 sm:h-10 md:h-12 block', fillClass)}
        preserveAspectRatio="none"
      >
        <path
          d="M0 28C240 56 480 56 720 28C960 0 1200 0 1440 28V56H0V28Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
