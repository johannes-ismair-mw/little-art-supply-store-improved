import { ArtSection } from './components/ArtSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductSection } from './components/ProductSection';
import { WelcomeSection } from './components/WelcomeSection';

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
        <WelcomeSection />
        <ProductSection />
        <ArtSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
