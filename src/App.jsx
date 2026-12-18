import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ValuePillars from './components/ValuePillars';
import CurriculumSection from './components/CurriculumSection';
import RoadmapSection from './components/RoadmapSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { INQUIRY_TRACK_OPTIONS } from './config/academy';

export default function App() {
  const [selectedTrack, setSelectedTrack] = useState(INQUIRY_TRACK_OPTIONS[0]);
  const [highlightTrigger, setHighlightTrigger] = useState(0);

  const handleSelectModule = (trackLabel) => {
    setSelectedTrack(trackLabel);
    setHighlightTrigger((prev) => prev + 1);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#060D1F] text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ValuePillars />
        <CurriculumSection
          selectedTrack={selectedTrack}
          onSelectModule={handleSelectModule}
        />
        <RoadmapSection />
        <FaqSection />
        <ContactSection
          selectedTrack={selectedTrack}
          onTrackChange={setSelectedTrack}
          highlightTrigger={highlightTrigger}
        />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
