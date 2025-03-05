import { ArtSection } from './components/ArtSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductSection } from './components/ProductSection';
import { WelcomeSection } from './components/WelcomeSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <WelcomeSection />
        <ProductSection />
        <ArtSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
