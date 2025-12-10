import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Apps from '../components/Apps';
import IoT from '../components/IoT';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Apps />
      <IoT />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
