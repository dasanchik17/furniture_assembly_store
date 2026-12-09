import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { MobileCallToAction } from '../components/layout/MobileCallToAction';
import { HeroSection } from '../sections/HeroSection';
import { ServicesSection } from '../sections/ServicesSection';
import { AboutSection } from '../sections/AboutSection';
import { EstimateSection } from '../sections/EstimateSection';
import { ProcessSection } from '../sections/ProcessSection';
import { ReviewsSection } from '../sections/ReviewsSection';
import { WorksSection } from '../sections/WorksSection';
import { FaqSection } from '../sections/FaqSection';
import { ContactsSection } from '../sections/ContactsSection';
import { useActiveSection } from '../hooks/useActiveSection';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scrollToSection';

export default function App() {
  const [category, setCategory] = useState('');
  const current = useActiveSection();
  useReveal();
  function chooseCategory(value: string) {
    setCategory(value);
    scrollToSection('estimate');
  }
  return (
    <>
      <Header current={current} />
      <main>
        <HeroSection />
        <ServicesSection category={category} onChoose={chooseCategory} />
        <AboutSection />
        <EstimateSection category={category} onCategory={setCategory} />
        <ProcessSection />
        <ReviewsSection />
        <WorksSection onChoose={chooseCategory} />
        <FaqSection />
        <ContactsSection />
      </main>
      <Footer />
      <MobileCallToAction category={category} current={current} />
    </>
  );
}
