import React from 'react';
import {
  Hero,
  Highlights,
  Certifications,
  About,
  Capabilities,
  Projects,
  Manufacturing,
  GlobalOperations,
  Industries,
  Clientele,
  FromTheFounder,
  ContactSection
} from '../components/Sections';

const Home = () => {
  return (
    <main>
      <Hero />
      <Highlights />
      <Certifications />
      <About />
      <Capabilities />
      <Projects />
      <Manufacturing />
      <GlobalOperations />
      <Industries />
      <Clientele />
      <FromTheFounder />
      <ContactSection />
    </main>
  );
};

export default Home;
