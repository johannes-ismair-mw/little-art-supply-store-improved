import { ArtSection } from './components/ArtSection';
import { FeedbackSection } from './components/FeedbackSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WelcomeSection } from './components/WelcomeSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <WelcomeSection />
        <ArtSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
}
