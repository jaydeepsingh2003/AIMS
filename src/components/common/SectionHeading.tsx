import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  badge?: string;
  badgeTone?: 'teal' | 'coral';
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  title,
  highlight,
  subtitle,
  badge,
  badgeTone = 'teal',
  centered = true,
  className,
  light = false,
}: SectionHeadingProps) {
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }
    const [before, ...rest] = title.split(highlight);
    const after = rest.join(highlight);
    return (
      <>
        {before}
        <span className={cn('italic font-semibold', light ? 'text-brand-coral' : 'text-brand-teal')}>
          {highlight}
        </span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={cn(centered && 'text-center', 'mb-12 md:mb-14', className)}
    >
      {badge && (
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4',
            light
              ? 'bg-white/15 text-brand-lavender'
              : badgeTone === 'coral'
                ? 'bg-brand-coral/10 text-brand-coral border border-brand-coral/25'
                : 'bg-brand-teal/10 text-brand-teal border border-brand-teal/20'
          )}
        >
          {badge}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-[2.5rem] font-bold mb-3 leading-tight',
          light ? 'text-white' : 'text-brand-navy'
        )}
      >
        {renderTitle()}
      </h2>
      {/* Curved organic underline accent */}
      <div className={cn('mb-4', centered ? 'flex justify-center' : 'flex justify-start')}>
        <svg
          width="88"
          height="10"
          viewBox="0 0 88 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={light ? 'text-brand-teal' : 'text-brand-teal'}
          aria-hidden="true"
        >
          <path
            d="M2 7.5C24 2 64 2 86 7.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {subtitle && (
        <p
          className={cn(
            'text-base md:text-lg max-w-2xl leading-relaxed',
            centered && 'mx-auto',
            light ? 'text-white/80' : 'text-brand-text/75'
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
