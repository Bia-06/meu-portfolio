import React from 'react';

import { SettingsProvider } from './context/SettingsContext';
import Background from './components/fx/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <SettingsProvider>
      <div className="relative min-h-screen">
        <Background />
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </SettingsProvider>
  );
}
