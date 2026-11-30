import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AppointmentSection } from './components/AppointmentSection';
import { ClinicScheduleSection } from './components/ClinicScheduleSection';
import { DoctorProfileSection } from './components/DoctorProfileSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MedicalExpertiseSection } from './components/MedicalExpertiseSection';
import { Navbar } from './components/Navbar';
import type { ConsultationDay } from './data/practiceData';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<ConsultationDay>('Tuesday');
  const [prefilledTopic, setPrefilledTopic] = useState('');

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F2442]">
        <Navbar />
        <main>
          <HeroSection
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            onSelectService={setPrefilledTopic}
          />
          <DoctorProfileSection />
          <MedicalExpertiseSection onSelectService={setPrefilledTopic} />
          <ClinicScheduleSection selectedDay={selectedDay} onSelectDay={setSelectedDay} />
          <LocationSection />
          <AppointmentSection
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
            prefilledTopic={prefilledTopic}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
