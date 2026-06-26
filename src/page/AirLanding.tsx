import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { WhoWeAre } from '../components/WhoWeAre';
import { Expertise } from '../components/Expertise';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { Cta } from '../components/Cta';
import { Footer } from '../components/Footer';

export const AirLanding = () => (
  <>
    <Header />
    <main>
      <Hero />
      <WhoWeAre />
      <Expertise />
      <Services />
      <Testimonials />
      <Cta />
    </main>
    <Footer />
  </>
);
