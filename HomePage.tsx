import { useLenis } from '@/hooks/useLenis';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CookieBanner } from '@/components/CookieBanner';
import { HeroSection } from '@/sections/HeroSection';
import { BrandStory } from '@/sections/BrandStory';
import { ProductsSection } from '@/sections/ProductsSection';
import { CommunitySection } from '@/sections/CommunitySection';
import { ContactSection } from '@/sections/ContactSection';

export function HomePage() {
  useLenis();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <BrandStory />
        <ProductsSection />
        <CommunitySection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
}
