import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { AppearancePanel } from './components/AppearancePanel';
import { CulturalDivider } from './components/CulturalMotifs';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastBanner, type ToastMessage } from './components/ToastBanner';
import { useAppearance } from './hooks/useAppearance';
import { useBookingStore } from './hooks/useBookingStore';
import { BenefitsSection } from './sections/BenefitsSection';
import { BookingDemoSection } from './sections/BookingDemoSection';
import { ContactSection } from './sections/ContactSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { FeedbackSection } from './sections/FeedbackSection';
import { HeroSection } from './sections/HeroSection';
import { MediaGallerySection } from './sections/MediaGallerySection';
import { ParticipationSection } from './sections/ParticipationSection';
import { SurveyProblemsSection } from './sections/SurveyProblemsSection';
import { TeamSection } from './sections/TeamSection';
import { TimelineBudgetSection } from './sections/TimelineBudgetSection';
import type { RoomId } from './types/hubs';

export default function App() {
  const {
    preferences,
    isDarkResolved,
    setMode,
    toggleLightDark,
    selectPreset,
    setCustomColors,
    setHapticsEnabled,
    resetAppearance,
  } = useAppearance();

  const {
    bookings,
    getSeatStatus,
    getRoomStats,
    addBooking,
    cancelBooking,
    resetDemoData,
  } = useBookingStore();

  const [selectedRoomId, setSelectedRoomId] = useState<RoomId>('homies-da-nang');
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = useCallback(
    (type: ToastMessage['type'], text: string) => {
      setToast({ id: Date.now(), type, text });
    },
    []
  );

  const handleQuickSelectRoom = useCallback((roomId: RoomId) => {
    setSelectedRoomId(roomId);
    const target = document.getElementById('dat-cho-demo');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col">
        <AmbientBackdrop />

        <Navbar
          isDark={isDarkResolved}
          hapticsEnabled={preferences.hapticsEnabled}
          onToggleTheme={toggleLightDark}
          onOpenAppearance={() => setAppearanceOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            hapticsEnabled={preferences.hapticsEnabled}
            getRoomStats={getRoomStats}
            onQuickSelectRoom={handleQuickSelectRoom}
          />

          <SurveyProblemsSection />

          <CulturalDivider />

          <BenefitsSection hapticsEnabled={preferences.hapticsEnabled} />

          <FeaturesSection hapticsEnabled={preferences.hapticsEnabled} />

          <CulturalDivider />

          <MediaGallerySection hapticsEnabled={preferences.hapticsEnabled} />

          <BookingDemoSection
            selectedRoomId={selectedRoomId}
            onSelectRoom={setSelectedRoomId}
            bookings={bookings}
            getSeatStatus={getSeatStatus}
            getRoomStats={getRoomStats}
            onConfirmBooking={addBooking}
            onCancelBooking={cancelBooking}
            onResetDemoData={resetDemoData}
            hapticsEnabled={preferences.hapticsEnabled}
            onNotify={notify}
          />

          <CulturalDivider />

          <ParticipationSection
            hapticsEnabled={preferences.hapticsEnabled}
            onNotify={notify}
          />

          <FeedbackSection
            hapticsEnabled={preferences.hapticsEnabled}
            onNotify={notify}
          />

          <CulturalDivider />

          <TimelineBudgetSection />

          <TeamSection />

          <ContactSection />
        </main>

        <Footer />

        <AppearancePanel
          open={appearanceOpen}
          onClose={() => setAppearanceOpen(false)}
          preferences={preferences}
          onSelectMode={setMode}
          onSelectPreset={selectPreset}
          onChangeCustomColors={setCustomColors}
          onToggleHaptics={setHapticsEnabled}
          onReset={resetAppearance}
        />

        <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
