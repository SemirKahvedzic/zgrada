import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingActions } from '@/components/widgets/FloatingActions';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Gallery } from '@/components/sections/Gallery';
import { Apartments } from '@/components/sections/Apartments';
import { Location } from '@/components/sections/Location';
import { WhyUs } from '@/components/sections/WhyUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQ } from '@/components/sections/FAQ';
import { ComingSoon } from '@/components/sections/ComingSoon';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Apartments />
        <Gallery />
        <WhyUs />
        <Location />
        <Testimonials />
        <FAQ />
        <ComingSoon />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
