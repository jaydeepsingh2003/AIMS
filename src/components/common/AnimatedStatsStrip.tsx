import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Stethoscope, Calendar, Award } from 'lucide-react';
import { Container } from './Container';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: 'book' | 'stethoscope' | 'calendar' | 'award';
}

const stats: StatItem[] = [
  {
    value: 400,
    suffix: '+',
    label: 'Theory Hours',
    sublabel: 'Comprehensive classroom instruction',
    icon: 'book',
  },
  {
    value: 300,
    suffix: '+',
    label: 'Practicum Hours',
    sublabel: 'Supervised clinical placement',
    icon: 'stethoscope',
  },
  {
    value: 3,
    suffix: '',
    label: 'Study Schedules',
    sublabel: 'Day, Evening & Weekend cohorts',
    icon: 'calendar',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Career-Focused',
    sublabel: 'Aligned with Ontario healthcare',
    icon: 'award',
  },
];

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const start = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function AnimatedStatsStrip() {
  const renderIcon = (icon: StatItem['icon']) => {
    switch (icon) {
      case 'book':
        return <BookOpen className="w-5 h-5 text-brand-blue" />;
      case 'stethoscope':
        return <Stethoscope className="w-5 h-5 text-brand-teal" />;
      case 'calendar':
        return <Calendar className="w-5 h-5 text-brand-blue" />;
      case 'award':
        return <Award className="w-5 h-5 text-brand-teal" />;
    }
  };

  return (
    <section className="relative z-10 -mt-2 sm:-mt-6 pb-8">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-[0_12px_40px_-10px_rgba(16,42,86,0.12)] border border-brand-border/80 p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y-0 lg:divide-x divide-brand-border/70">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'lg:pl-8 flex flex-col items-center text-center' : 'flex flex-col items-center text-center'}
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-sky flex items-center justify-center mb-3">
                  {renderIcon(stat.icon)}
                </div>
                <div className="text-3xl sm:text-4xl font-bold font-heading text-brand-navy tracking-tight mb-1">
                  <CountUpNumber target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-bold text-brand-blue mb-0.5">{stat.label}</div>
                <div className="text-xs text-brand-text/65 leading-snug max-w-[180px]">
                  {stat.sublabel}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
