import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Faq from './components/Faq';
import Companies from './components/Companies';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Faq />
        <Companies />
        {/* Empty in the design as well (700px desktop, 824px mobile): content still to come. */}
        <div className="blank" aria-hidden="true" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
