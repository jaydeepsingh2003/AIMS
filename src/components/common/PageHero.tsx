import { motion } from 'framer-motion';
import { Container } from './Container';
import { cn } from '../../lib/utils';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundClass?: string;
}

export function PageHero({ title, subtitle, backgroundClass }: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative pt-20 pb-24 md:pt-24 md:pb-28 overflow-hidden',
        backgroundClass || 'bg-gradient-to-br from-brand-blue via-brand-navy to-brand-blue'
      )}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-teal/15 rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <Container className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 font-heading"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>

      {/* Organic bottom wave transition */}
      <div
        className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-[0] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-6 md:h-9 text-brand-bg block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 20C360 44 1080 -4 1440 20V40H0V20Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}
