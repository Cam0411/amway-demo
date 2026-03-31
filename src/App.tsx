/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Lenis from "lenis";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProblemSection } from "./components/ProblemSection";
import { StandardsSection } from "./components/StandardsSection";
import { TechnologySection } from "./components/TechnologySection";
import { CostSection } from "./components/CostSection";
import { AppSection } from "./components/AppSection";
import { FAQSection } from "./components/FAQSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { ContactModal } from "./components/ContactModal";

import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <ErrorBoundary>
      <div className="font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
        <Navbar onOpenContact={() => setIsContactModalOpen(true)} />
        <main className="pt-20 md:pt-24">
          <Hero onOpenContact={() => setIsContactModalOpen(true)} />
          <ProblemSection />
          <StandardsSection />
          <TechnologySection />
          <CostSection />
          <AppSection />
          <FAQSection />
          <CTASection onOpenContact={() => setIsContactModalOpen(true)} />
        </main>
        <Footer onOpenContact={() => setIsContactModalOpen(true)} />
        <BackToTop />
        <ContactModal 
          isOpen={isContactModalOpen} 
          onClose={() => setIsContactModalOpen(false)} 
        />
      </div>
    </ErrorBoundary>
  );
}
