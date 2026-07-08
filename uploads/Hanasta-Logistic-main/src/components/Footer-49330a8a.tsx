import React, { MouseEvent, useState } from 'react';
import { Ship, ArrowUp, ArrowRight } from 'lucide-react';
import { translations } from '../translations';
import LegalModal from './LegalModals';

interface FooterProps {
  lang: 'ID' | 'EN';
  scrollToSection: (id: string) => void;
}

export default function Footer({ lang, scrollToSection }: FooterProps) {
  const t = translations[lang];
  const [modalType, setModalType] = useState<'terms' | 'privacy' | null>(null);

  const handleQuickLink = (e: MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="bg-midnight text-platinum pt-20 pb-12 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Top visual row with logo and scroll to top button */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-12 border-b border-white/10 gap-8">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 text-platinum flex items-center justify-center rounded-sm">
              <Ship className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-display font-semibold text-lg tracking-tight text-white leading-none">
                HANASTA LOGISTICS
              </span>
              <span className="block text-xs font-mono tracking-widest text-platinum/60 uppercase leading-none mt-1">
                Hanalog.id
              </span>
            </div>
          </div>

          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-platinum/70 hover:text-white transition-colors duration-200"
          >
            <span>{lang === 'ID' ? 'KEMBALI KE ATAS' : 'SCROLL TO TOP'}</span>
            <div className="w-8 h-8 rounded-full border border-white/15 hover:border-white flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* Informative Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">
          
          {/* Section 1: Corporate Pitch */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="font-display font-bold text-base text-white tracking-tight uppercase">
              {lang === 'ID' ? 'Solusi Logistik Skala Besar' : 'Large-Scale Institutional Logistics'}
            </h4>
            <p className="font-sans text-xs sm:text-sm text-platinum/70 leading-relaxed max-w-sm">
              {lang === 'ID'
                ? 'Penyedia layanan pengapalan dan pengangkutan kargo berat B2B berlisensi penuh, melayani rute domestik dan rute global ke Asia, Eropa, dan sekitarnya.'
                : 'Fully compliant, enterprise-grade B2B heavy cargo shipment framework, organizing domestic lanes and absolute global reach to Asia, Europe and worldwide.'}
            </p>
            <div className="flex gap-4 pt-2">
              <span className="text-[10px] font-mono bg-white/10 text-platinum px-2 py-0.5 rounded-sm uppercase tracking-wider">
                Cargo Min 10kg/100kg
              </span>
              <span className="text-[10px] font-mono bg-white/10 text-platinum px-2 py-0.5 rounded-sm uppercase tracking-wider">
                B2B Only
              </span>
            </div>
          </div>

          {/* Section 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              {lang === 'ID' ? 'Navigasi Cepat' : 'Sitemap'}
            </h4>
            <ul className="space-y-2.5">
              {[
                { id: 'hero', label: t.navHome },
                { id: 'services', label: t.navServices },
                { id: 'about', label: t.navAbout },
                { id: 'articles', label: t.navArticles },
                { id: 'partnership', label: t.navPartnership },
                { id: 'contact', label: t.navContact },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleQuickLink(e, link.id)}
                    className="font-sans text-xs sm:text-sm text-platinum/60 hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3 h-3 text-platinum/30" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Legal & Admin lines */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs text-white uppercase tracking-wider">
              {lang === 'ID' ? 'Hubungi Kami' : 'Institutional Address'}
            </h4>
            <div className="space-y-3 font-sans text-xs sm:text-sm text-platinum/70 leading-relaxed">
              <p>
                <strong>Hanasta Logistics (Hanalog.id)</strong><br />
                Rawamangun, Jakarta Timur, Indonesia
              </p>
              <p>
                <strong>WhatsApp:</strong> +62 822-9700-6099<br />
                <strong>Email:</strong> hanastalogistics@gmail.com
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-platinum/40 gap-4">
          <p>© 2026 Hanasta Logistics (Hanalog.id). {lang === 'ID' ? 'Hak Cipta Dilindungi Undang-Undang.' : 'All Rights Reserved.'}</p>
          <div className="flex gap-6">
            <span 
              onClick={() => setModalType('terms')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {lang === 'ID' ? 'Syarat & Ketentuan' : 'Terms of Services'}
            </span>
            <span 
              onClick={() => setModalType('privacy')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {lang === 'ID' ? 'Kebijakan Privasi' : 'Privacy Policies'}
            </span>
          </div>
        </div>

      </div>

      {modalType && (
        <LegalModal 
          lang={lang} 
          type={modalType} 
          onClose={() => setModalType(null)} 
        />
      )}
    </footer>
  );
}
