import { motion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  ClipboardCheck,
  Droplets,
  HeartHandshake,
  Scale,
  Stethoscope,
} from 'lucide-react';
import { MEDICAL_EXPERTISE, type ExpertiseService } from '../data/practiceData';

interface MedicalExpertiseSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

function renderServiceIcon(name: ExpertiseService['iconName']) {
  const iconClass = 'h-6 w-6 text-[#1D4ED8]';
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case 'droplet':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'scale':
      return <Scale className={iconClass} aria-hidden="true" />;
  }
}

export function MedicalExpertiseSection({ onSelectService }: MedicalExpertiseSectionProps) {
  return (
    <section
      id="expertise"
      className="border-t border-slate-100 bg-gradient-to-b from-white via-[#F6FAFF] to-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1D4ED8]">
              AREAS OF CLINICAL PRACTICE
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2442] text-balance">
              Focused Medical &amp; Specialist Consultations
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-slate-600">
            Comprehensive outpatient consultation services spanning general adult medicine,
            gastroenterology, diabetes care, and weight management.
          </p>
        </motion.div>

        {/* 6 Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MEDICAL_EXPERTISE.map((service, idx) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_34px_-18px_rgba(15,36,66,0.09)] transition-shadow duration-200 hover:border-[#1D4ED8]/30 hover:shadow-[0_22px_48px_-20px_rgba(29,78,216,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] transition-colors duration-200 group-hover:bg-[#1D4ED8]/12">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-slate-400 tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#0F2442]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <a
                  href="#contact"
                  onClick={() => onSelectService?.(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-[#0F2442] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
                >
                  <span>Inquire for Consultation</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
