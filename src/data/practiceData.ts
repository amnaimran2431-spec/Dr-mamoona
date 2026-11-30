export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/eg2Kpq3jHYNVa72p9?g_st=aw';
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Kazi+Hospital,+Temple+Road,+Lahore,+Pakistan&output=embed';

export const CLINIC_INFO = {
  doctorName: 'Dr. Mamoona Ghias',
  title: 'Consultant Physician & Gastroenterologist',
  academicRank: 'Assistant Professor of Medicine',
  institution: 'King Edward Medical University',
  qualifications: 'MBBS, FCPS (Medicine)',
  clinicName: 'Kazi Hospital',
  clinicAddress: 'Temple Road, Lahore',
  consultationDays: ['Tuesday', 'Wednesday', 'Friday', 'Saturday'] as const,
  consultationTiming: '2:00 PM – 7:00 PM',
};

export type ConsultationDay = (typeof CLINIC_INFO.consultationDays)[number];

export interface CredentialItem {
  id: string;
  label: string;
  title: string;
  detail: string;
  iconName: 'graduation' | 'building' | 'stethoscope' | 'award' | 'scale';
}

export const DOCTOR_CREDENTIALS: CredentialItem[] = [
  {
    id: 'medical-qualifications',
    label: 'Medical Qualifications',
    title: 'MBBS, FCPS (Medicine)',
    detail: 'Fellow of the College of Physicians and Surgeons Pakistan in Internal Medicine.',
    iconName: 'graduation',
  },
  {
    id: 'academic-appointment',
    label: 'Academic Appointment',
    title: 'Assistant Professor of Medicine',
    detail: 'King Edward Medical University, Lahore.',
    iconName: 'building',
  },
  {
    id: 'clinical-practice',
    label: 'Clinical Specialization',
    title: 'Consultant Physician & Gastroenterologist',
    detail: 'Consultation Physician and Gastroenterologist providing comprehensive adult medical care.',
    iconName: 'stethoscope',
  },
  {
    id: 'diabetology',
    label: 'Diabetology Certification',
    title: 'Certified Diabetologist',
    detail: 'Certified by EACME, EACCME, and ASCEND.',
    iconName: 'award',
  },
  {
    id: 'obesity-management',
    label: 'Weight & Metabolic Care',
    title: 'Certified in Obesity & Weight Management (UK)',
    detail: 'Structured clinical certification in evidence-based obesity and weight management.',
    iconName: 'scale',
  },
];

export interface ExpertiseService {
  number: string;
  title: string;
  description: string;
  iconName: 'stethoscope' | 'activity' | 'clipboard' | 'droplet' | 'heart' | 'scale';
}

export const MEDICAL_EXPERTISE: ExpertiseService[] = [
  {
    number: '01',
    title: 'General Medicine Consultation',
    description:
      'Thorough evaluation and evidence-based medical consultation for acute and chronic adult health conditions.',
    iconName: 'stethoscope',
  },
  {
    number: '02',
    title: 'Gastroenterology Consultation',
    description:
      'Specialist clinical assessment and medical guidance focused on gastrointestinal and digestive system health.',
    iconName: 'activity',
  },
  {
    number: '03',
    title: 'Digestive Health Assessment',
    description:
      'Structured diagnostic review and personalized medical consultation for ongoing digestive wellbeing.',
    iconName: 'clipboard',
  },
  {
    number: '04',
    title: 'Diabetes Consultation',
    description:
      'Dedicated diabetes care and metabolic consultation guided by accredited international diabetology training.',
    iconName: 'droplet',
  },
  {
    number: '05',
    title: 'Obesity Management',
    description:
      'Individualized, medically supervised obesity management focused on sustainable long-term patient health.',
    iconName: 'heart',
  },
  {
    number: '06',
    title: 'Weight Management Consultation',
    description:
      'Structured clinical weight management planning tailored to each patient’s medical profile and wellbeing goals.',
    iconName: 'scale',
  },
];

export const WEEKLY_SCHEDULE = [
  { day: 'Monday', active: false },
  { day: 'Tuesday', active: true },
  { day: 'Wednesday', active: true },
  { day: 'Thursday', active: false },
  { day: 'Friday', active: true },
  { day: 'Saturday', active: true },
  { day: 'Sunday', active: false },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Doctor', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
] as const;
