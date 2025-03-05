import { ArtSection } from './sections/ArtSection';
import { CarouselSection } from './sections/CarouselSection';
import { FeedbackSection } from './sections/FeedbackSection';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { ProductSection } from './sections/ProductSection';
import { WelcomeSection } from './sections/WelcomeSection';

export default function Home() {
  return (
    <>
      <a
        className="bg-primary absolute left-0 z-100 m-3 -translate-y-16 p-3 text-white focus:translate-y-0"
        href="#main-content"
      >
        Skip Navigation
      </a>
      <Header />
      <main id="main-content">
        <CarouselSection />
        <WelcomeSection />
        <ProductSection />
        <ArtSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
