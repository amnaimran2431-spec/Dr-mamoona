import { motion } from 'motion/react';
import { CalendarCheck2, Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CLINIC_INFO, GOOGLE_MAPS_EMBED_URL, GOOGLE_MAPS_URL } from '../data/practiceData';

export function LocationSection() {
  return (
    <section
      id="location"
      className="border-t border-slate-100 bg-gradient-to-b from-white via-[#F7FAFF] to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header modeled on Screenshot 4 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#1D4ED8]">
            CLINIC LOCATION &amp; DIRECTIONS
          </p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2442] text-balance">
            We’d Love to Welcome You
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            Visit {CLINIC_INFO.clinicName} on {CLINIC_INFO.clinicAddress} for scheduled
            consultations and specialist medical care.
          </p>
        </motion.div>

        {/* 3-Column White Info Cards Row modeled on Screenshot 4 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {/* Card 1: Visit Us */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_32px_-18px_rgba(15,36,66,0.1)]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0F2442]">VISIT US</p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F2442]">
                {CLINIC_INFO.clinicName}
              </p>
              <p className="mt-0.5 text-sm text-slate-600">{CLINIC_INFO.clinicAddress}</p>
            </div>
          </div>

          {/* Card 2: Clinic Schedule */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_32px_-18px_rgba(15,36,66,0.1)]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0F2442]">CONSULTATION HOURS</p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F2442] tabular-nums">
                {CLINIC_INFO.consultationTiming}
              </p>
              <p className="mt-0.5 text-sm text-slate-600">
                {CLINIC_INFO.consultationDays.join(', ')}
              </p>
            </div>
          </div>

          {/* Card 3: Appointment Inquiry */}
          <div className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_32px_-18px_rgba(15,36,66,0.1)]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1D4ED8]">
              <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0F2442]">BOOK CONSULTATION</p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F2442]">
                {CLINIC_INFO.doctorName}
              </p>
              <a
                href="#contact"
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                <span>Open Request Form Below</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Full-Width Map Container with Floating Info Overlay & GET DIRECTIONS Button (Screenshot 4) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-[0_22px_54px_-24px_rgba(15,36,66,0.14)]"
        >
          <div className="relative h-[420px] w-full overflow-hidden rounded-2xl bg-[#EFF6FF]">
            <iframe
              title="Kazi Hospital, Temple Road, Lahore — Google Maps"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />

            {/* Floating White Hospital Card on Top-Left of Map (Screenshot 4 inspiration) */}
            <div className="hidden sm:block sm:absolute sm:top-4 sm:left-4 sm:z-10 sm:w-80 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_14px_36px_-12px_rgba(15,36,66,0.22)] backdrop-blur-sm">
              <p className="text-base font-bold text-[#0F2442]">{CLINIC_INFO.clinicName}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {CLINIC_INFO.clinicAddress}
              </p>
              <p className="mt-2 text-xs font-medium text-slate-500 tabular-nums">
                {CLINIC_INFO.consultationDays.join(', ')} · {CLINIC_INFO.consultationTiming}
              </p>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-[#0F2442]"
              >
                <span>View larger map</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Prominent Royal-Blue GET DIRECTIONS Action Bar */}
          <div className="flex flex-col items-start justify-between gap-4 px-3 pt-4 pb-2 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#0F2442]">
                {CLINIC_INFO.clinicName}, {CLINIC_INFO.clinicAddress}
              </p>
              <p className="text-xs text-slate-500">
                Tap GET DIRECTIONS to open the exact pin in Google Maps.
              </p>
            </div>

            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16 }}
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#1D4ED8] px-8 py-3.5 text-sm font-bold tracking-wider text-white shadow-[0_14px_30px_-10px_rgba(29,78,216,0.5)] transition-colors hover:bg-[#1E40AF] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>GET DIRECTIONS</span>
              <ExternalLink className="h-4 w-4 opacity-85" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
