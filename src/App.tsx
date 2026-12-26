import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { ACADEMY_CONFIG } from './config/academyConfig';
import { AcademyHeader } from './components/AcademyHeader';
import { HeroSection } from './components/HeroSection';
import { HallmarkBentoGrid } from './components/HallmarkBentoGrid';
import { ProgramsSection } from './components/ProgramsSection';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { AdmissionsShowcase } from './components/AdmissionsShowcase';
import { CallbackModal } from './components/CallbackModal';
import { MobileStickyFooter } from './components/MobileStickyFooter';
import { AcademyFooter } from './components/AcademyFooter';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = ACADEMY_CONFIG.translations.en;

  useEffect(() => {
    document.documentElement.lang = 'en';
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openModal = (defaultGrade = '') => {
    setSelectedGrade(defaultGrade);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E293B]">
      <AcademyHeader
        t={t}
        onOpenEnquiry={() => openModal('')}
      />

      <main>
        <HeroSection t={t} onRequestCallback={() => openModal('')} />

        <HallmarkBentoGrid
          t={t}
          onNotifyToast={(message) => setToastMessage(message)}
        />

        <ProgramsSection t={t} onEnquireTrack={(grade) => openModal(grade)} />

        <TestimonialsSlider t={t} />

        <AdmissionsShowcase t={t} onRequestCallback={() => openModal('')} />
      </main>

      <AcademyFooter t={t} />

      <MobileStickyFooter t={t} />

      <CallbackModal
        isOpen={modalOpen}
        initialGrade={selectedGrade}
        t={t}
        onClose={() => setModalOpen(false)}
      />

      {/* Accessible Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-[#15803D]/30 bg-[#1E293B] px-4 py-2.5 text-xs font-medium text-white shadow-lg md:bottom-6"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[#4ADE80]"
            aria-hidden="true"
          />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
