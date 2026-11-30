import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO, GOOGLE_MAPS_URL, NAV_LINKS } from '../data/practiceData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-[#FAFCFF] text-[#0F2442]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Physician Identity */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-editorial text-2xl font-semibold tracking-tight text-[#0F2442]"
            >
              {CLINIC_INFO.doctorName}
            </a>
            <p className="mt-2 text-sm font-semibold text-[#1E40AF]">{CLINIC_INFO.title}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              {CLINIC_INFO.qualifications} · {CLINIC_INFO.academicRank}, {CLINIC_INFO.institution}.
            </p>
          </div>

          {/* Clinic Location & Hours */}
          <div className="space-y-3.5 text-sm md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Clinic &amp; Schedule
            </p>

            <div className="flex items-start gap-2.5 text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <span>
                {CLINIC_INFO.clinicName}, {CLINIC_INFO.clinicAddress}
              </span>
            </div>

            <div className="flex items-start gap-2.5 text-slate-700">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <span>{CLINIC_INFO.consultationDays.join(', ')}</span>
            </div>

            <div className="flex items-start gap-2.5 text-slate-700 tabular-nums">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <span>{CLINIC_INFO.consultationTiming}</span>
            </div>

            <div className="pt-1">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] transition-colors hover:text-[#0F2442]"
              >
                <span>View on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Section Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </p>
            <ul className="mt-3.5 grid grid-cols-2 gap-2.5 text-sm md:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-[#1D4ED8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.doctorName}. All rights reserved.
          </p>
          <p>
            {CLINIC_INFO.clinicName}, {CLINIC_INFO.clinicAddress}
          </p>
        </div>
      </div>
    </footer>
  );
}
