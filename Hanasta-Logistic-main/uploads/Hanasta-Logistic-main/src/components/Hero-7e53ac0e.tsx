import { ArrowRight, Weight, ShieldCheck, Ship, ChevronDown } from 'lucide-react';
import { translations } from '../translations';

interface HeroProps {
  lang: 'ID' | 'EN';
  scrollToSection: (id: string) => void;
}

export default function Hero({ lang, scrollToSection }: HeroProps) {
  const t = translations[lang];

  return (
    <section
      id="hero"
      className="relative min-h-[640px] lg:min-h-[85vh] pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-white"
    >
      {/* Absolute image background & custom geometric gradient overlay */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1400"
          alt="Logistics Cargo Symmetry"
          className="w-full h-full object-cover opacity-25 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-gradient"></div>
        
        {/* Subtle geometric line accent */}
        <div className="absolute top-0 left-[40%] w-[1px] h-full bg-gray-100 hidden lg:block" />
        <div className="absolute top-[50%] left-0 w-full h-[1px] bg-gray-100 hidden lg:block" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Text Presentation Column */}
        <div className="lg:col-span-8 space-y-6 select-none">
          
          {/* Executive Sub-Tag / Badge with Geometric Balance specifications */}
          <span className="text-xs font-bold tracking-[0.3em] text-midnight uppercase block">
            {t.heroCargoHint}
          </span>

          {/* Majestic Rolex-Sized Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-midnight leading-[1.1] max-w-3xl">
            {t.heroTitle.includes(',') ? (
              <>
                {t.heroTitle.split(',')[0]},<br />
                {t.heroTitle.split(',')[1]}
              </>
            ) : t.heroTitle}
          </h1>

          {/* Calm, highly legible Sub-headline with breathing space */}
          <p className="font-sans text-base sm:text-lg text-charcoal/90 leading-relaxed max-w-xl">
            {t.heroSubtitle}
          </p>

          {/* Premium Call to Action Area */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-block text-center bg-midnight text-white px-8 py-4.5 rounded-sm text-xs font-bold tracking-wider uppercase hover:shadow-xl transition-all duration-300 cursor-pointer pointer-events-auto"
            >
              {t.heroCTA}
            </button>

            <button
              onClick={() => scrollToSection('services')}
              className="flex items-center justify-center gap-2 text-midnight hover:text-midnight/70 font-mono text-xs uppercase tracking-widest font-bold py-4 px-6 border border-gray-200 hover:border-midnight/40 transition-colors duration-300 rounded-sm cursor-pointer"
            >
              <span>{lang === 'ID' ? 'Pelajari Layanan' : 'Discover Services'}</span>
            </button>
          </div>

          {/* Trust assurances row */}
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-midnight shrink-0 border border-gray-100">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-charcoal/80">
                {lang === 'ID' ? 'Asuransi Kargo Penuh' : 'Fully Certified Cargo'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-midnight shrink-0 border border-gray-100">
                <Ship className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium text-charcoal/80">
                {lang === 'ID' ? 'Konektivitas Global' : 'Worldwide Network'}
              </span>
            </div>
          </div>

        </div>

        {/* Floating side card for additional balance */}
        <div className="lg:col-span-4 hidden lg:block">
          <div className="p-8 bg-white/95 backdrop-blur-md border border-gray-150 rounded-sm shadow-xl space-y-6">
            <span className="text-[10px] font-mono tracking-widest text-charcoal/50 uppercase block">
              {lang === 'ID' ? 'SPESIFIKASI OPERASI' : 'OPERATION CODES'}
            </span>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs border-b border-gray-100 pb-2">
                <span className="font-medium text-charcoal/60">CARGO CLASS</span>
                <span className="font-mono font-bold text-midnight">HEAVY FREIGHT</span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-gray-100 pb-2">
                <span className="font-medium text-charcoal/60">OPERATION RANGE</span>
                <span className="font-mono font-bold text-emerald-600 truncate max-w-[200px] text-right" title={t.heroCargoHint}>
                  {lang === 'ID' ? 'SKALA KORPORASI BESAR' : 'LARGE CORP SCALE'}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs border-b border-gray-100 pb-2">
                <span className="font-medium text-charcoal/60">INTER-ISLAND</span>
                <span className="font-mono font-semibold text-midnight">SABANG - MERAUKE</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-charcoal/60">GLOBAL REACH</span>
                <span className="font-mono font-semibold text-midnight">EU & ASIA DIRECT</span>
              </div>
            </div>
            <div className="bg-midnight/5 p-3 rounded-sm">
              <p className="text-[11px] text-charcoal/90 leading-relaxed font-sans">
                {lang === 'ID' 
                  ? 'Kami khusus menangani muatan besar korporasi dengan solusi personal premium.' 
                  : 'We focus purely on enterprise bulk shipments to secure premier transit care.'}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Elegant scroll indicator */}
      <div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer text-charcoal/40 hover:text-midnight transition-colors" 
        onClick={() => scrollToSection('services')}
      >
        <span className="font-mono text-[9px] tracking-widest uppercase">
          {lang === 'ID' ? 'GULIR KE BAWAH' : 'DISCOVER MORE'}
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
