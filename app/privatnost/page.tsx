import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PrivacyPolicy } from '@/components/sections/PrivacyPolicy';
import { FloatingActions } from '@/components/widgets/FloatingActions';

export const metadata: Metadata = {
  title: 'Politika privatnosti i kolačića',
  description:
    'Koje podatke ELLE Residence prikuplja, zašto, koliko dugo ih čuvamo, kome se prenose i koja su vaša prava. Pregled kolačića i upravljanje pristankom.',
  alternates: { canonical: '/privatnost' },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <PrivacyPolicy />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
