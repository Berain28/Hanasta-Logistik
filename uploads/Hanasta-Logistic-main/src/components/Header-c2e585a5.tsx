import { useState, useEffect } from 'react';
import { Menu, X, Ship, Globe, Phone, ArrowUpRight } from 'lucide-react';
import { translations } from '../translations';

interface HeaderProps {
  lang: 'ID' | 'EN';
  setLang: (lang: 'ID' | 'EN') => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

export default function Header({ lang, setLang, activeSection, scrollToSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: t.navHome },
    { id: 'services', label: t.navServices },
    { id: 'about', label: t.navAbout },
    { id: 'articles', label: t.navArticles },
    { id: 'partnership', label: t.navPartnership },
    { id: 'contact', label: t.navContact },
  ];

  const handleNavItemClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); handleNavItemClick('hero'); }}
          className="flex items-center gap-3 group transition-transform duration-300 whitespace-nowrap overflow-hidden"
        >
          <div className="w-10 h-10 bg-midnight text-platinum flex items-center justify-center rounded-sm transition-transform duration-500 group-hover:rotate-12 shrink-0">
            <Ship className="w-5 h-5 stroke-[1.5]" />
          </div>
          <div className="flex-1 min-w-0">
            <span className="block font-display font-bold text-base lg:text-lg tracking-tight text-midnight leading-none truncate">
              HANASTA LOGISTICS
            </span>
            <span className="block text-[10px] sm:text-xs font-mono tracking-widest text-charcoal/70 uppercase leading-none mt-1 truncate">
              Hanalog.id
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          <ul className="flex items-center gap-6 xl:gap-8 text-xs font-semibold tracking-luxury uppercase text-midnight">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavItemClick(item.id);
                  }}
                  className={`relative py-2 block whitespace-nowrap transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-midnight opacity-100 font-bold border-b border-midnight'
                      : 'text-midnight/60 hover:text-midnight hover:opacity-100'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-gray-200 mx-1"></div>

          {/* Language Toggle */}
          <div className="flex items-center gap-3 text-[11px] font-bold text-midnight border border-gray-200 px-3 py-1.5 rounded-full shrink-0">
            <button
              onClick={() => setLang('ID')}
              className={`cursor-pointer transition-opacity duration-300 ${
                lang === 'ID' ? 'opacity-100' : 'opacity-30 hover:opacity-75'
              }`}
            >
              ID
            </button>
            <span className="text-gray-300 font-normal">|</span>
            <button
              onClick={() => setLang('EN')}
              className={`cursor-pointer transition-opacity duration-300 ${
                lang === 'EN' ? 'opacity-100' : 'opacity-30 hover:opacity-75'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavItemClick('contact');
            }}
            className="flex items-center gap-2 bg-midnight text-platinum text-xs font-mono uppercase tracking-widest font-bold py-2.5 px-5 hover:bg-midnight/90 active:bg-midnight transition-all duration-300 border border-midnight rounded-sm shadow-sm whitespace-nowrap shrink-0"
          >
            WhatsApp
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Nav Button */}
        <div className="flex items-center gap-4 lg:hidden">
          {/* Mobile Language Toggle */}
          <div className="flex items-center bg-gray-100 p-0.5 rounded-sm border border-gray-200">
            <button
              onClick={() => setLang('ID')}
              className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-sm transition-all duration-300 ${
                lang === 'ID' ? 'bg-midnight text-platinum' : 'text-charcoal/60'
              }`}
            >
              ID
            </button>
            <button
              onClick={() => setLang('EN')}
              className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-sm transition-all duration-300 ${
                lang === 'EN' ? 'bg-midnight text-platinum' : 'text-charcoal/60'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-midnight hover:bg-gray-100 rounded-sm transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[1.5]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-gray-200 py-6 px-6 shadow-xl z-40 transition-all duration-300 max-h-[calc(100vh-65px)] overflow-y-auto">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavItemClick(item.id);
                  }}
                  className={`block py-2 text-base font-sans font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-midnight border-l-2 border-midnight pl-3 font-semibold'
                      : 'text-charcoal/80 hover:text-midnight pl-3'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-4">
            <a
              href="https://wa.me/6282297006099"
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 w-full bg-midnight text-platinum text-sm font-mono uppercase tracking-wider font-semibold py-3 px-6 hover:bg-midnight/90 active:bg-midnight transition-colors border border-midnight rounded-sm"
            >
              <Phone className="w-4 h-4" />
              WhatsApp: +62 822-9700-6099
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
