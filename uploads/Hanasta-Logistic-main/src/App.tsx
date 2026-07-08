import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Articles from './components/Articles';
import Partnership from './components/Partnership';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<'ID' | 'EN'>('ID');
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Smooth scroll logic
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  // Scroll spy to detect active section in real-time
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'about', 'articles', 'partnership', 'contact'];
      const scrollPosition = window.scrollY + 200; // offsets trigger early for perfect eye highlight

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-midnight selection:text-platinum">
      {/* Premium Sticky Navigation Bar */}
      <Header
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        
        {/* Hero Area */}
        <Hero lang={lang} scrollToSection={scrollToSection} />

        {/* Services Area */}
        <Services lang={lang} scrollToSection={scrollToSection} />

        {/* About Area */}
        <About lang={lang} />

        {/* Articles/Journal Grid */}
        <Articles lang={lang} />

        {/* Partnership Coalition Block */}
        <Partnership lang={lang} scrollToSection={scrollToSection} />

        {/* Contact form and cargo estimation helper */}
        <Contact lang={lang} />

      </main>

      {/* High-contrast Luxury Footer */}
      <Footer lang={lang} scrollToSection={scrollToSection} />
    </div>
  );
}
