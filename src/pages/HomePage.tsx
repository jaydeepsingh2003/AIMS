import { Link } from 'react-router-dom';
import {
  Calendar,
  ArrowRight,
  Heart,
  Users,
  CheckCircle2,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { CTASection } from '../components/common/CTASection';
import { WaveDivider } from '../components/common/WaveDivider';
import { AnimatedStatsStrip } from '../components/common/AnimatedStatsStrip';
import { FAQAccordion, type FAQItem } from '../components/common/FAQAccordion';
import { ProgramCard } from '../components/cards/ProgramCard';
import { ScheduleCard } from '../components/cards/ScheduleCard';
import { CareerPathCard } from '../components/cards/CareerPathCard';
import { RequirementCard } from '../components/cards/RequirementCard';
import { PageMeta } from '../components/feedback/PageMeta';
import { programs } from '../data/programs';
import { careerPaths } from '../data/careers';
import { admissionRequirements } from '../data/admissions';
import { siteInfo } from '../data/site';

const homeFaqs: FAQItem[] = [
  {
    question: 'How long does the Personal Support Worker (PSW) program take?',
    answer:
      'Program duration depends on your chosen schedule: Day Classes run 27 weeks, Evening Classes run 36 weeks, and Weekend Classes run 43 weeks. Every format includes the full 400 theory hours and 300 clinical practicum hours.',
  },
  {
    question: 'Do you help arrange clinical practicum placements?',
    answer:
      'Yes. AIMS Healthcare College coordinates your 300-hour supervised clinical practicum in licensed Ontario long-term care, retirement, or community care settings so you gain real-world confidence before graduation.',
  },
  {
    question: 'Can I study while working or caring for family?',
    answer:
      'Absolutely. Our Day, Evening, and Weekend cohorts are specifically structured for adult learners, working professionals, and parents who need predictable, flexible timetables.',
  },
  {
    question: 'What are the main admission requirements?',
    answer:
      'Applicants generally need an Ontario Secondary School Diploma (OSSD) or mature student status, English proficiency, standard medical/immunization clearances, and a Vulnerable Sector Check (VSC) prior to clinical placement.',
  },
];

export function HomePage() {
  const pswProgram = programs[0];

  return (
    <>
      <PageMeta
        title="Home"
        description="AIMS Healthcare College in Ontario offers career-focused healthcare training, featuring our Personal Support Worker (PSW) Diploma with flexible schedules."
      />

      {/* 1. Hero Section */}
      <section className="relative w-full bg-gradient-to-r from-[#eef2fa] via-[#f4f7fc] to-[#eef2fa] overflow-hidden">

        {/* ── MOBILE HERO (< sm) ── */}
        <div className="block sm:hidden">
          {/* Image with gradient overlay */}
          <div className="relative w-full h-[88vw] max-h-[520px] overflow-hidden">
            <img
              src="/images/hero-mobile.jpg"
              alt="AIMS Healthcare College Students"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
            {/* Bottom gradient overlay for text */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/80 via-[#003366]/20 to-transparent" />
            {/* Text overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-brand-teal mb-1">
                Ontario Registered Career College
              </p>
              <h1 className="text-2xl font-extrabold text-white font-heading leading-tight mb-1">
                Build a Rewarding Career<br />in Healthcare
              </h1>
              <p className="text-xs text-white/80 leading-relaxed">
                Personal Support Worker (PSW) Diploma — Flexible schedules. Real experience.
              </p>
            </div>
          </div>

          {/* Mobile CTA Buttons */}
          <div className="px-4 py-4 bg-white border-b border-brand-border/60">
            <div className="flex flex-col gap-2.5">
              <PrimaryButton to="/apply" size="md" fullWidth className="!rounded-full shadow-md">
                <span>Apply Now for Next Intake</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </PrimaryButton>
              <PrimaryButton to="/programs" variant="outline" size="md" fullWidth className="!rounded-full !border-brand-navy/20 !text-brand-navy">
                <span>Explore Programs</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* ── DESKTOP / TABLET HERO (sm+) — unchanged ── */}
        <div className="hidden sm:block relative w-full max-w-[1920px] mx-auto select-none">
          {/* Main Hero Banner Image */}
          <img
            src="/images/hero-banner.png"
            alt="AIMS Healthcare College - Build a Rewarding Career in Healthcare"
            className="w-full h-auto block"
            loading="eager"
            decoding="async"
          />

          {/* Interactive Clickable Overlays mapped to button & card positions */}
          <div className="absolute inset-0">
            {/* APPLY NOW Button Hotspot */}
            <Link
              to="/apply"
              className="absolute rounded-full transition-all duration-200 hover:ring-2 hover:ring-white/80 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-blue cursor-pointer"
              style={{
                left: '5.4%',
                top: '59.2%',
                width: '15.4%',
                height: '9.0%',
              }}
              title="Apply Now for Next Intake"
              aria-label="Apply Now for Next Intake"
            >
              <span className="sr-only">Apply Now</span>
            </Link>

            {/* EXPLORE PROGRAMS Button Hotspot */}
            <Link
              to="/programs"
              className="absolute rounded-full transition-all duration-200 hover:ring-2 hover:ring-brand-blue/50 hover:bg-brand-blue/[0.04] focus:outline-none focus:ring-2 focus:ring-brand-navy cursor-pointer"
              style={{
                left: '21.4%',
                top: '59.2%',
                width: '16.6%',
                height: '9.0%',
              }}
              title="Explore Healthcare Programs"
              aria-label="Explore Healthcare Programs"
            >
              <span className="sr-only">Explore Programs</span>
            </Link>

            {/* 4 Stat Cards Hotspots */}
            <Link
              to="/programs/personal-support-worker"
              className="absolute rounded-2xl transition-all duration-200 hover:bg-brand-blue/[0.04] cursor-pointer"
              style={{ left: '5.2%', top: '71.5%', width: '9.8%', height: '21.0%' }}
              title="400+ Theory Hours"
              aria-label="400+ Theory Hours - Comprehensive learning"
            />
            <Link
              to="/programs/personal-support-worker"
              className="absolute rounded-2xl transition-all duration-200 hover:bg-brand-blue/[0.04] cursor-pointer"
              style={{ left: '15.6%', top: '71.5%', width: '9.8%', height: '21.0%' }}
              title="300+ Practicum Hours"
              aria-label="300+ Practicum Hours - Hands-on experience"
            />
            <Link
              to="/programs/personal-support-worker"
              className="absolute rounded-2xl transition-all duration-200 hover:bg-brand-blue/[0.04] cursor-pointer"
              style={{ left: '26.0%', top: '71.5%', width: '9.8%', height: '21.0%' }}
              title="Flexible Study Options"
              aria-label="Flexible Study Options - Day, Evening & Weekend"
            />
            <Link
              to="/career-opportunities"
              className="absolute rounded-2xl transition-all duration-200 hover:bg-brand-blue/[0.04] cursor-pointer"
              style={{ left: '36.4%', top: '71.5%', width: '9.8%', height: '21.0%' }}
              title="Career Opportunities Across Ontario"
              aria-label="Career Opportunities Across Ontario"
            />
          </div>
        </div>

        {/* Semantic HTML for SEO and Accessibility */}
        <div className="sr-only">
          <h1>AIMS Healthcare College - Build a Rewarding Career in Healthcare</h1>
          <p>
            Gain the skills, knowledge and hands-on experience to make a real difference in people's lives. Join AIMS Healthcare College and take the next step towards a meaningful career as a Personal Support Worker (PSW) in Ontario, Canada.
          </p>
          <ul>
            <li>400+ Theory Hours - Comprehensive learning</li>
            <li>300+ Practicum Hours - Hands-on experience</li>
            <li>Flexible Study Options - Day, Evening & Weekend</li>
            <li>Career Opportunities - Across Ontario</li>
          </ul>
        </div>
      </section>

      {/* 2. Animated Count-Up Stats Strip */}
      <AnimatedStatsStrip />

      {/* 3. Key Value Propositions / Why AIMS */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            badge="Welcome to AIMS Healthcare College"
            badgeTone="coral"
            title="Compassionate Training. Real Clinical Confidence."
            highlight="Clinical"
            subtitle="Registered career training in Stoney Creek, Ontario — designed to take you from classroom foundations to a fulfilling healthcare career."
          />

          <div className="grid md:grid-cols-3 gap-7">
            <div className="card-premium p-7 sm:p-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-sky flex items-center justify-center text-brand-blue mb-5">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-brand-navy mb-2.5">
                Flexible Scheduling
              </h3>
              <p className="text-sm text-brand-text/75 leading-relaxed mb-4">
                Whether you need daytime, evening, or weekend classes, our schedules are built to accommodate your family and work responsibilities.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal bg-brand-sage px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Day, Evening &amp; Weekend Cohorts</span>
              </div>
            </div>

            <div className="card-premium p-7 sm:p-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-sage flex items-center justify-center text-brand-teal mb-5">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-brand-navy mb-2.5">
                Hands-on Clinical Practicum
              </h3>
              <p className="text-sm text-brand-text/75 leading-relaxed mb-4">
                Gain real-world patient care experience with 300 hours of clinical placement in licensed Ontario healthcare and long-term care facilities.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal bg-brand-sage px-3 py-1 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>300 Hours Supervised Placement</span>
              </div>
            </div>

            <div className="card-premium p-7 sm:p-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-coral/10 flex items-center justify-center text-brand-coral mb-5">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-brand-navy mb-2.5">
                Supportive Community
              </h3>
              <p className="text-sm text-brand-text/75 leading-relaxed mb-4">
                Small class sizes and experienced clinical preceptors dedicated to your personal, academic, and career success from day one.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal bg-brand-sage px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Ontario Registered Career College</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <WaveDivider fillClass="text-brand-sky" bgClass="bg-white" />

      {/* 4. Featured Personal Support Worker Program */}
      <section className="section-padding bg-brand-sky">
        <Container>
          <SectionHeading
            badge="Accredited Diploma"
            title="Your Path to Becoming a Certified PSW"
            highlight="Certified PSW"
            subtitle="Prepare for one of Ontario's most in-demand and impactful healthcare careers."
          />
          <ProgramCard program={pswProgram} />
        </Container>
      </section>

      <WaveDivider fillClass="text-brand-cream" bgClass="bg-brand-sky" />

      {/* 5. Flexible Study Schedules */}
      <section className="section-padding bg-brand-cream">
        <Container>
          <SectionHeading
            badge="Your Pace, Your Schedule"
            badgeTone="coral"
            title="Study Schedules Built Around Your Life"
            highlight="Your Life"
            subtitle="Choose the timetable that best fits your commitments without compromising instructional quality."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {pswProgram.schedules.map((schedule, idx) => (
              <ScheduleCard key={idx} schedule={schedule} index={idx} />
            ))}
          </div>
        </Container>
      </section>

      <WaveDivider fillClass="text-white" bgClass="bg-brand-cream" />

      {/* 6. Career Pathways */}
      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            badge="Ontario Career Outlook"
            title="Where Your Compassion Makes a Difference"
            highlight="Compassion"
            subtitle="Explore the diverse healthcare and community settings where Ontario Personal Support Workers build rewarding careers."
          />

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {careerPaths.map((career, idx) => (
              <CareerPathCard key={career.id} career={career} index={idx} />
            ))}
          </div>

          <div className="text-center">
            <PrimaryButton to="/career-opportunities" variant="outline" size="md">
              <span>Explore All Career Opportunities</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </PrimaryButton>
          </div>
        </Container>
      </section>

      <WaveDivider fillClass="text-brand-sky" bgClass="bg-white" />

      {/* 7. Admissions Requirements Preview */}
      <section className="section-padding bg-brand-sky">
        <Container>
          <SectionHeading
            badge="Getting Started"
            title="We'll Guide You Every Step of the Way"
            highlight="Every Step"
            subtitle="Ready for your next chapter? Review our key prerequisite areas — our friendly team helps you through every document."
          />

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {admissionRequirements.slice(0, 3).map((req, idx) => (
              <RequirementCard key={req.id} requirement={req} index={idx} />
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-brand-border/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div>
              <h4 className="text-lg font-bold text-brand-navy font-heading mb-1">
                Need details on testing, medical clearances, or VSC?
              </h4>
              <p className="text-sm text-brand-text/70">
                View our complete list of 6 prerequisite categories and admissions documentation checklist.
              </p>
            </div>
            <PrimaryButton to="/admissions" size="md" className="shrink-0">
              <span>View Full Admissions Guide</span>
              <ArrowRight className="w-4 h-4" />
            </PrimaryButton>
          </div>
        </Container>
      </section>

      <WaveDivider fillClass="text-brand-cream" bgClass="bg-brand-sky" />

      {/* 8. Frequently Asked Questions (inspired by Divine Home Care) */}
      <section className="section-padding bg-brand-cream">
        <Container>
          <SectionHeading
            badge="Common Questions"
            title="Frequently Asked Questions"
            highlight="Questions"
            subtitle="Everything prospective students ask before starting their Personal Support Worker diploma."
          />
          <FAQAccordion items={homeFaqs} />

          {/* Pre-Footer Campus Welcome Card */}
          <div className="mt-14 p-7 sm:p-10 rounded-3xl bg-white border border-brand-border/80 shadow-[0_12px_36px_-10px_rgba(16,42,86,0.1)] grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-brand-coral/10 text-brand-coral mb-3">
                Visit Our Stoney Creek Campus
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-brand-navy mb-2">
                Still Have Questions? Let&apos;s Talk in Person or by Phone
              </h3>
              <p className="text-sm sm:text-base text-brand-text/75 leading-relaxed mb-5">
                Whether you&apos;re switching careers or starting fresh in healthcare, our admissions team is happy to walk you through schedules, tuition options, and next intake dates.
              </p>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-brand-navy font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-teal" />
                  <span>{siteInfo.address}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-coral" />
                  <span>Mon–Fri: 9 AM – 5 PM</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href={`tel:${siteInfo.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-teal hover:bg-[#24736c] text-white text-sm font-bold shadow-md shadow-brand-teal/20 transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteInfo.phone}</span>
              </a>
              <a
                href={`mailto:${siteInfo.email}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border-2 border-brand-blue/20 bg-brand-sky hover:border-brand-blue text-brand-navy text-sm font-bold transition-all"
              >
                <Mail className="w-4 h-4 text-brand-blue" />
                <span>Email Admissions</span>
              </a>
              <p className="text-[11px] text-center text-brand-text/60">
                No application fee to inquire • Friendly reply within 1 business day
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. Final Enrolment CTA */}
      <CTASection
        title="Begin Your Journey in Healthcare Today"
        description="Connect with our friendly admissions team in Stoney Creek, Ontario to discuss course schedules, entry requirements, and upcoming class start dates."
        primaryAction={{ label: 'Apply for Admission', href: '/apply' }}
        secondaryAction={{ label: 'Contact Campus Office', href: '/contact' }}
      />
    </>
  );
}
