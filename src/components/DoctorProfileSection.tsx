import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Building2,
  Clock,
  GraduationCap,
  MapPin,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { CLINIC_INFO, DOCTOR_CREDENTIALS, type CredentialItem } from '../data/practiceData';

function renderCredentialIcon(name: CredentialItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#1D4ED8]';
  switch (name) {
    case 'graduation':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'scale':
      return <Scale className={iconClass} aria-hidden="true" />;
  }
}

export function DoctorProfileSection() {
  return (
    <section id="about" className="border-t border-slate-100 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Split Doctor Profile Showcase Card modeled on Screenshot 3 */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-24px_rgba(15,36,66,0.12)]"
        >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Side: Doctor Name, Intro, 2-Column Bullet Credentials, Hospital/Hours Box & CTA */}
            <div className="flex flex-col justify-between p-8 sm:p-11 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#1D4ED8]">
                  ABOUT THE PHYSICIAN
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2442]">
                  {CLINIC_INFO.doctorName}
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  {CLINIC_INFO.doctorName} is an experienced{' '}
                  <span className="font-semibold text-[#0F2442]">{CLINIC_INFO.title}</span> and{' '}
                  <span className="font-semibold text-[#0F2442]">{CLINIC_INFO.academicRank}</span>{' '}
                  at <span className="font-semibold text-[#0F2442]">{CLINIC_INFO.institution}</span>
                  , with verified qualifications and certifications in:
                </p>

                {/* 2-Column Bulleted Qualifications List (Screenshot 3 style) */}
                <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-slate-700 sm:grid-cols-2">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>MBBS, FCPS (Medicine)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>Assistant Professor of Medicine (KEMU)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>Consultation Physician &amp; Gastroenterologist</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>Certified Diabetologist (EACME, EACCME, ASCEND)</span>
                  </li>
                  <li className="flex items-start gap-2.5 sm:col-span-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                    />
                    <span>Certified in Obesity and Weight Management (UK)</span>
                  </li>
                </ul>

                {/* Structured Clinic / Hours / Institution Info Card (Screenshot 3 inner box) */}
                <div className="mt-7 grid grid-cols-1 gap-5 rounded-2xl border border-slate-200/80 bg-[#F9FBFF] p-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0F2442]">Hospital</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {CLINIC_INFO.clinicName}, {CLINIC_INFO.clinicAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0F2442]">Consultation Hours</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 tabular-nums">
                        Tue, Wed, Fri, Sat: {CLINIC_INFO.consultationTiming}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 sm:col-span-2">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0F2442]">Academic Appointment</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {CLINIC_INFO.academicRank} · {CLINIC_INFO.institution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#expertise"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#1D4ED8] px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#1E40AF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <span>Explore Medical Expertise</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-[#0F2442] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  Book a Consultation
                </a>
              </div>
            </div>

            {/* Right Side: Clean Integrated Doctor Portrait Frame (Screenshot 3 right column) */}
            <div className="relative flex flex-col items-center justify-center border-t border-slate-100 bg-gradient-to-b from-[#F4F8FF] via-[#F9FBFF] to-white p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
              <div
                role="img"
                aria-label="Official physician portrait placeholder for Dr. Mamoona Ghias"
                className="flex w-full max-w-xs flex-col items-center rounded-3xl border border-[#1D4ED8]/12 bg-white p-8 text-center shadow-[0_18px_42px_-20px_rgba(15,36,66,0.14)]"
              >
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-[#1D4ED8]/15 bg-[#F4F8FF]">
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
                      strokeOpacity="0.16"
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

                <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#0F2442]">
                  {CLINIC_INFO.doctorName}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#1D4ED8]">
                  {CLINIC_INFO.qualifications}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">
                  Official Doctor Portrait Placeholder
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detailed White Credential Cards with Blue Icons */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTOR_CREDENTIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_-18px_rgba(15,36,66,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8]/30 ${
                idx === DOCTOR_CREDENTIALS.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] transition-colors group-hover:bg-[#1D4ED8]/12">
                  {renderCredentialIcon(item.iconName)}
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#0F2442]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
