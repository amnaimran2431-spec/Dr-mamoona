import { motion } from 'motion/react';
import { Calendar, CalendarCheck2, Clock, MapPin } from 'lucide-react';
import { CLINIC_INFO, WEEKLY_SCHEDULE, type ConsultationDay } from '../data/practiceData';

interface ClinicScheduleSectionProps {
  selectedDay: ConsultationDay;
  onSelectDay: (day: ConsultationDay) => void;
}

export function ClinicScheduleSection({
  selectedDay,
  onSelectDay,
}: ClinicScheduleSectionProps) {
  return (
    <section id="schedule" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-24px_rgba(15,36,66,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Blue Architectural Summary Panel */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F2442] via-[#16325C] to-[#1D4ED8] p-8 sm:p-10 text-white lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-blue-200">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>CLINIC SCHEDULE</span>
                </div>

                <h2 className="mt-4 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  Outpatient Consultation Hours
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
                  Evening clinic sessions held four days a week for planned consultations and
                  follow-up care.
                </p>
              </div>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-blue-100">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-blue-200">Clinic &amp; Location</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      {CLINIC_INFO.clinicName}
                    </p>
                    <p className="text-sm text-blue-100/90">{CLINIC_INFO.clinicAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-blue-100">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-blue-200">Consultation Timing</p>
                    <p className="mt-0.5 text-base font-semibold text-white tabular-nums">
                      {CLINIC_INFO.consultationTiming}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Weekly Timetable */}
            <div className="flex flex-col justify-between bg-white p-8 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0F2442]">Weekly Clinic Days</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Select an active consultation day below to prefill your appointment request.
                    </p>
                  </div>
                  <div className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                    4 Days / Week
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {WEEKLY_SCHEDULE.map((item) => {
                    const isSelected = item.active && selectedDay === item.day;
                    if (!item.active) {
                      return (
                        <div
                          key={item.day}
                          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3.5 text-slate-400"
                        >
                          <span className="text-sm font-medium">{item.day}</span>
                          <span className="text-xs font-medium">No Clinic</span>
                        </div>
                      );
                    }

                    const activeDay = item.day as ConsultationDay;
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() => onSelectDay(activeDay)}
                        aria-pressed={isSelected}
                        className={`flex min-h-[54px] items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                          isSelected
                            ? 'border-[#1D4ED8] bg-[#EFF6FF] shadow-sm'
                            : 'border-slate-200 bg-white hover:border-[#1D4ED8]/50 hover:bg-[#F8FBFF]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CalendarCheck2
                            className={`h-4 w-4 shrink-0 ${
                              isSelected ? 'text-[#1D4ED8]' : 'text-[#1E40AF]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-[#0F2442]">{item.day}</span>
                        </div>
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isSelected ? 'text-[#1D4ED8]' : 'text-slate-600'
                          }`}
                        >
                          {CLINIC_INFO.consultationTiming}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <p className="text-xs sm:text-sm text-slate-600">
                  Selected day:{' '}
                  <span className="font-semibold text-[#0F2442]">
                    {selectedDay} ({CLINIC_INFO.consultationTiming})
                  </span>
                </p>
                <a
                  href="#contact"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  Request {selectedDay} Consultation
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
