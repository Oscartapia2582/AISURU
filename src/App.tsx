import { CartProvider } from '@/contexts/CartContext';
import { UIProvider } from '@/contexts/UIContext';
import { useLenisInit } from '@/hooks/useLenis';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewPanel from '@/components/QuickViewPanel';
import HeroSection from '@/sections/HeroSection';
import EditorialFeature from '@/sections/EditorialFeature';
import ParallaxGridGallery from '@/sections/ParallaxGridGallery';
import ProductCarousel from '@/sections/ProductCarousel';
import LifestyleHotspots from '@/sections/LifestyleHotspots';
import BrandStory from '@/sections/BrandStory';
import LogoCloud from '@/sections/LogoCloud';
import SplitFeature from '@/sections/SplitFeature';
import Testimonials from '@/sections/Testimonials';
import NewsletterSection from '@/sections/NewsletterSection';

function AppContent() {
  useLenisInit();

  return (
    <div className="relative">
      <Navigation />
      <main>
        <HeroSection />
        <EditorialFeature />
        <ParallaxGridGallery />
        <ProductCarousel />
        <LifestyleHotspots />
        <BrandStory />
        <LogoCloud />
        <SplitFeature />
        <Testimonials />
        <NewsletterSection />
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewPanel />
    </div>
  );
}

export default function App() {
  return (
    <UIProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </UIProvider>
  );
}
