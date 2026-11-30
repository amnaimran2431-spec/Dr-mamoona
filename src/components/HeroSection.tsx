import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Heart,
  MapPin,
  Search,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  MEDICAL_EXPERTISE,
  type ConsultationDay,
} from '../data/practiceData';

interface HeroSectionProps {
  selectedDay: ConsultationDay;
  onSelectDay: (day: ConsultationDay) => void;
  onSelectService: (serviceTitle: string) => void;
}

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Review Credentials',
    description: 'MBBS, FCPS (Medicine) & Assistant Professor at KEMU.',
    icon: UserCheck,
  },
  {
    step: '02',
    title: 'Choose Consultation',
    description: 'Digestive health, diabetes care, or weight management.',
    icon: Search,
  },
  {
    step: '03',
    title: 'Select Clinic Day',
    description: 'Tue, Wed, Fri & Sat · 2:00 PM – 7:00 PM at Kazi Hospital.',
    icon: CalendarCheck,
  },
  {
    step: '04',
    title: 'Submit Inquiry',
    description: 'Prepare your consultation request with preferred timing.',
    icon: ClipboardList,
  },
] as const;

export function HeroSection({
  selectedDay,
  onSelectDay,
  onSelectService,
}: HeroSectionProps) {
  const [quickService, setQuickService] = useState(MEDICAL_EXPERTISE[0].title);

  const handleQuickBook = () => {
    onSelectService(quickService);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-white via-[#F9FBFF] to-[#EFF6FF]/75 pt-8 pb-16 sm:pt-12 sm:pb-20"
    >
      {/* Sweeping Right-Side Royal Blue Organic Curve inspired by Screenshot 1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 hidden h-[640px] w-[48%] overflow-hidden lg:block"
      >
        <svg
          viewBox="0 0 720 680"
          fill="none"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroBlueWave" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="60%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
          </defs>
          <path
            d="M150 0H720V600C580 650 380 620 230 520C80 420 20 220 150 0Z"
            fill="url(#heroBlueWave)"
          />
          <circle cx="585" cy="145" r="95" fill="white" fillOpacity="0.06" />
          <circle cx="215" cy="480" r="65" fill="white" fillOpacity="0.06" />
        </svg>

        {/* Subtle geometric medical plus grid motif */}
        <div className="absolute top-28 right-14 grid grid-cols-4 gap-3 opacity-25">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-white" />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headline, Description, Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pr-4"
          >
            <p className="text-xs font-semibold tracking-[0.2em] text-[#1D4ED8]">
              TRUSTED MEDICAL EXPERTISE
            </p>

            <h1 className="mt-3 font-editorial text-[clamp(2.5rem,4.5vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-[#0F2442] text-balance">
              <span className="relative inline-block text-[#1D4ED8]">
                {CLINIC_INFO.doctorName}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 12"
                  className="mt-0.5 w-full text-[#2563EB]/45"
                  fill="none"
                >
                  <path
                    d="M2 8.5C68 2.5 182 2 258 7.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-semibold text-[#0F2442]">
              {CLINIC_INFO.title}
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
              Expert medical consultation focused on digestive health, diabetes care, obesity
              management and comprehensive patient wellbeing.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16 }}
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(29,78,216,0.45)] transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16 }}
                href="#location"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0F2442]/15 bg-white px-6 py-3 text-sm font-semibold text-[#0F2442] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <MapPin className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>View Clinic Location</span>
              </motion.a>
            </div>

            {/* Quick Consultation Bar inspired by Screenshot 2 */}
            <div className="mt-9 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_16px_40px_-16px_rgba(15,36,66,0.12)]">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12 sm:items-center">
                <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 sm:col-span-5 sm:border-r sm:border-slate-100">
                  <Search className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="hero-quick-service"
                      className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Consultation Area
                    </label>
                    <select
                      id="hero-quick-service"
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full truncate bg-transparent text-xs font-semibold text-[#0F2442] focus:outline-none"
                    >
                      {MEDICAL_EXPERTISE.map((item) => (
                        <option key={item.number} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 sm:col-span-4">
                  <Calendar className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="hero-quick-day"
                      className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                    >
                      Preferred Day
                    </label>
                    <select
                      id="hero-quick-day"
                      value={selectedDay}
                      onChange={(e) => onSelectDay(e.target.value as ConsultationDay)}
                      className="w-full bg-transparent text-xs font-semibold text-[#0F2442] focus:outline-none"
                    >
                      {CLINIC_INFO.consultationDays.map((day) => (
                        <option key={day} value={day}>
                          {day}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={handleQuickBook}
                    className="w-full min-h-[42px] rounded-xl bg-[#0F2442] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Doctor Portrait Frame on Organic Blue Curve + Floating Card (Screenshots 1 & 2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Mobile / Tablet blue curve backdrop */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative rounded-[2rem] bg-gradient-to-br from-[#2563EB] to-[#1E40AF] p-6 sm:p-8 lg:bg-none lg:p-4">
                {/* Floating Care Heart Badge (Screenshot 1 inspiration) */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-6 right-6 z-20 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/40 bg-white shadow-[0_14px_30px_-10px_rgba(15,36,66,0.22)]"
                  aria-hidden="true"
                >
                  <Heart className="h-5 w-5 fill-[#EF4444] text-[#EF4444]" />
                </motion.div>

                {/* Floating Top-Left Credential Badge */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute top-14 left-0 z-20 items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_16px_34px_-12px_rgba(15,36,66,0.18)]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0F2442] whitespace-nowrap">
                      MBBS, FCPS (Medicine)
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                      Assistant Professor · KEMU
                    </p>
                  </div>
                </motion.div>

                {/* Official Physician Portrait Placeholder Frame */}
                <div
                  role="img"
                  aria-label="Official physician portrait placeholder for Dr. Mamoona Ghias"
                  className="relative mx-auto flex aspect-[4/4.2] max-w-[390px] flex-col items-center justify-between overflow-hidden rounded-[2rem] border border-white/60 bg-gradient-to-b from-white via-[#F7FAFF] to-[#EFF6FF] p-7 text-center shadow-[0_24px_60px_-20px_rgba(15,36,66,0.28)]"
                >
                  <div className="flex w-full items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span className="text-[#1D4ED8]">PHYSICIAN PORTRAIT</span>
                    <span>KAZI HOSPITAL</span>
                  </div>

                  <div className="my-auto flex flex-col items-center">
                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#1D4ED8]/15 bg-white shadow-[0_14px_34px_-14px_rgba(29,78,216,0.28)]">
                      <svg
                        viewBox="0 0 120 120"
                        className="h-24 w-24 text-[#1D4ED8]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          stroke="currentColor"
                          strokeOpacity="0.14"
                          strokeWidth="1.5"
                        />
                        <circle cx="60" cy="43" r="16" stroke="currentColor" strokeWidth="2.2" />
                        <path
                          d="M31 92C33.5 76.5 45.2 67 60 67C74.8 67 86.5 76.5 89 92"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <path
                          d="M48 69C51 76 55 81 60 81C65 81 69 76 72 69"
                          stroke="#0F2442"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <p className="mt-5 font-editorial text-2xl font-semibold text-[#0F2442]">
                      {CLINIC_INFO.doctorName}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Official Portrait Placeholder
                    </p>
                  </div>

                  <div className="flex w-full items-center justify-center gap-2 border-t border-slate-200/70 pt-3 text-xs font-medium text-slate-600">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    <span>{CLINIC_INFO.title}</span>
                  </div>
                </div>

                {/* Bottom Floating Doctor Card inspired by Screenshot 2 */}
                <div className="relative z-20 mx-auto -mt-7 max-w-[420px] rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-[0_18px_40px_-14px_rgba(15,36,66,0.2)]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0F2442]">
                          {CLINIC_INFO.doctorName}
                        </p>
                        <p className="truncate text-xs font-medium text-slate-500">
                          {CLINIC_INFO.clinicName} · {CLINIC_INFO.consultationTiming}
                        </p>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Step "How It Works" Horizontal Row inspired by Screenshot 1 */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 rounded-3xl border border-slate-200/80 bg-white px-6 py-10 shadow-[0_16px_44px_-24px_rgba(15,36,66,0.1)] sm:px-10"
        >
          <div className="text-center">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2442]">
              How Your Consultation Works
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              4 clear steps to prepare for your visit at {CLINIC_INFO.clinicName}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#0F2442]">{item.title}</h3>
                  <p className="mt-1.5 max-w-[22ch] text-xs leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
