import { ArtSection } from './components/ArtSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';

export default function Home() {
  return (
    <>
      <Header />
      <h1>Hello World</h1>
      <main>
        <ArtSection />
      </main>
      <Footer />
    </>
  );
}
