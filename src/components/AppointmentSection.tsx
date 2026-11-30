import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Info, MessageSquare, Phone, Send, User } from 'lucide-react';
import { CLINIC_INFO, type ConsultationDay } from '../data/practiceData';

interface AppointmentSectionProps {
  selectedDay: ConsultationDay;
  onSelectDay: (day: ConsultationDay) => void;
  prefilledTopic: string;
}

interface FormErrors {
  patientName?: string;
  phoneNumber?: string;
  preferredDay?: string;
}

export function AppointmentSection({
  selectedDay,
  onSelectDay,
  prefilledTopic,
}: AppointmentSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredDay, setPreferredDay] = useState<ConsultationDay>(selectedDay);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<{
    patientName: string;
    phoneNumber: string;
    preferredDay: ConsultationDay;
    message: string;
  } | null>(null);

  useEffect(() => {
    setPreferredDay(selectedDay);
  }, [selectedDay]);

  useEffect(() => {
    if (prefilledTopic) {
      setMessage((prev) =>
        prev.trim() === '' || prev.startsWith('Consultation inquiry regarding: ')
          ? `Consultation inquiry regarding: ${prefilledTopic}`
          : prev
      );
    }
  }, [prefilledTopic]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (patientName.trim().length < 2) {
      nextErrors.patientName = 'Please enter the patient’s full name.';
    }
    const digits = phoneNumber.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phoneNumber = 'Please enter a valid contact phone number.';
    }
    if (!CLINIC_INFO.consultationDays.includes(preferredDay)) {
      nextErrors.preferredDay = 'Please choose a valid consultation day.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedPreview({
      patientName: patientName.trim(),
      phoneNumber: phoneNumber.trim(),
      preferredDay,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedPreview(null);
    setPatientName('');
    setPhoneNumber('');
    setMessage('');
    setErrors({});
  };

  return (
    <section id="contact" className="border-t border-slate-100 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Context & Clear Demo Integration Notice */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-[0.18em] text-[#1D4ED8]">
              APPOINTMENT REQUEST
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F2442] text-balance">
              Request a Clinic Consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Complete the form to prepare an appointment inquiry for {CLINIC_INFO.doctorName} at{' '}
              {CLINIC_INFO.clinicName}, {CLINIC_INFO.clinicAddress}.
            </p>

            {/* Transparent Demo Mode Notice */}
            <div
              role="note"
              className="mt-7 rounded-2xl border border-[#1D4ED8]/20 bg-[#F4F8FF] p-5"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0F2442]">
                    Demo Form Notice
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                    This form is currently a front-end demonstration preview and is not connected to
                    a live clinic booking backend. Submitting this form validates and previews your
                    request locally without booking a real appointment.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-[#0F2442]">Consultation Days:</span>{' '}
                {CLINIC_INFO.consultationDays.join(', ')}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold text-[#0F2442]">Consultation Hours:</span>{' '}
                {CLINIC_INFO.consultationTiming}
              </p>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-[0_22px_54px_-24px_rgba(15,36,66,0.12)]">
              {submittedPreview ? (
                <div className="py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1D4ED8]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl sm:text-3xl font-semibold text-[#0F2442]">
                    Demo Request Preview Prepared
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    No appointment has been booked. This interface is a demonstration preview and
                    requires backend clinic integration before accepting real patient requests.
                  </p>

                  <dl className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-[#F9FBFF] p-5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">Patient Name</dt>
                      <dd className="font-semibold text-[#0F2442]">
                        {submittedPreview.patientName}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">Phone Number</dt>
                      <dd className="font-semibold text-[#0F2442] tabular-nums">
                        {submittedPreview.phoneNumber}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-medium text-slate-500">Preferred Day</dt>
                      <dd className="font-semibold text-[#1D4ED8]">
                        {submittedPreview.preferredDay} ({CLINIC_INFO.consultationTiming})
                      </dd>
                    </div>
                    {submittedPreview.message && (
                      <div className="border-t border-slate-200/70 pt-3">
                        <dt className="font-medium text-slate-500">Message</dt>
                        <dd className="mt-1 text-slate-700">{submittedPreview.message}</dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#0F2442]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2442] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    Edit or Try Another Demo Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Patient Name */}
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Patient Name
                      </label>
                      <div className="relative mt-2">
                        <User
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="patient-name"
                          name="patientName"
                          type="text"
                          required
                          autoComplete="name"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="Full name"
                          aria-invalid={Boolean(errors.patientName)}
                          aria-describedby={errors.patientName ? 'patient-name-error' : undefined}
                          className={`w-full min-h-[46px] rounded-xl border bg-white py-2.5 pr-4 pl-10 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.patientName
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/20'
                          }`}
                        />
                      </div>
                      {errors.patientName && (
                        <p id="patient-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Phone Number
                      </label>
                      <div className="relative mt-2">
                        <Phone
                          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="phone-number"
                          name="phoneNumber"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="0300 0000000"
                          aria-invalid={Boolean(errors.phoneNumber)}
                          aria-describedby={errors.phoneNumber ? 'phone-number-error' : undefined}
                          className={`w-full min-h-[46px] rounded-xl border bg-white py-2.5 pr-4 pl-10 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.phoneNumber
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-[#1D4ED8] focus:ring-[#1D4ED8]/20'
                          }`}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p
                          id="phone-number-error"
                          className="mt-1.5 text-xs font-medium text-red-600"
                        >
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Consultation Day */}
                  <div>
                    <label
                      htmlFor="preferred-day"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Preferred Consultation Day
                    </label>
                    <div className="relative mt-2">
                      <Calendar
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                        aria-hidden="true"
                      />
                      <select
                        id="preferred-day"
                        name="preferredDay"
                        value={preferredDay}
                        onChange={(e) => {
                          const day = e.target.value as ConsultationDay;
                          setPreferredDay(day);
                          onSelectDay(day);
                        }}
                        className="w-full min-h-[46px] appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm font-medium text-[#0F2442] transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      >
                        {CLINIC_INFO.consultationDays.map((day) => (
                          <option key={day} value={day}>
                            {day} ({CLINIC_INFO.consultationTiming})
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.preferredDay && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.preferredDay}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="appointment-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Message
                    </label>
                    <div className="relative mt-2">
                      <MessageSquare
                        className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-slate-400"
                        aria-hidden="true"
                      />
                      <textarea
                        id="appointment-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Briefly describe your consultation reason or preferred time window..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pr-4 pl-10 text-sm text-[#0F2442] placeholder:text-slate-400 transition-colors focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Demo submission only — requires backend integration for live booking.
                    </p>
                    <motion.button
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ duration: 0.16 }}
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(29,78,216,0.45)] transition-colors hover:bg-[#1E40AF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                    >
                      <span>Submit Request</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
