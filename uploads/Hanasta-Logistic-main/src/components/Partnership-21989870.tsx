import { ArrowRight, Handshake, Users, Shield, Compass } from 'lucide-react';
import { translations } from '../translations';

interface PartnershipProps {
  lang: 'ID' | 'EN';
  scrollToSection: (id: string) => void;
}

export default function Partnership({ lang, scrollToSection }: PartnershipProps) {
  const t = translations[lang];

  return (
    <section id="partnership" className="py-24 sm:py-32 bg-midnight text-platinum relative overflow-hidden">
      
      {/* Decorative dark vector grid pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-white/10 text-platinum font-mono text-[11px] font-bold tracking-widest uppercase rounded-sm border border-white/10">
              <Handshake className="w-4 h-4 text-platinum" />
              <span>{t.partnershipSubtitle}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
              {t.partnershipTitle}
            </h2>

            <p className="font-sans text-sm sm:text-base text-platinum/80 leading-relaxed max-w-2xl">
              {t.partnershipDesc}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-platinum shrink-0 text-xs">
                  ✓
                </div>
                <span className="font-sans text-xs sm:text-sm text-platinum/90 font-medium">
                  {lang === 'ID' ? 'Skema Tarif Afiliasi Khusus B2B' : 'Custom Corporate Volume Pricing'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-platinum shrink-0 text-xs">
                  ✓
                </div>
                <span className="font-sans text-xs sm:text-sm text-platinum/90 font-medium">
                  {lang === 'ID' ? 'Skalabilitas Armada Darat/Laut/Udara' : 'Priority Vessel Space Reservation'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-platinum shrink-0 text-xs">
                  ✓
                </div>
                <span className="font-sans text-xs sm:text-sm text-platinum/90 font-medium">
                  {lang === 'ID' ? 'Manajer Akun Korporasi Khusus' : 'Dedicated B2B Account Officers'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-platinum shrink-0 text-xs">
                  ✓
                </div>
                <span className="font-sans text-xs sm:text-sm text-platinum/90 font-medium">
                  {lang === 'ID' ? 'Prioritas Pelacakan Langsung' : 'Concierge Priority Tracking Access'}
                </span>
              </li>
            </ul>

            <button
              onClick={() => scrollToSection('contact')}
              className="inline-block text-center bg-white text-midnight hover:bg-platinum text-xs font-semibold tracking-widest uppercase py-4.5 px-8 transition-all duration-300 rounded-sm cursor-pointer"
            >
              {t.partnershipCTA}
            </button>
          </div>

          {/* Visual Presentation Column */}
          <div className="lg:col-span-5">
            <div className="bg-white/5 border border-white/10 p-8 sm:p-10 rounded-sm space-y-6 relative">
              
              {/* Highlight design */}
              <div className="absolute top-4 right-4 pointer-events-none text-white/5 font-display text-8xl font-bold font-mono">
                B2B
              </div>

              <div className="flex -space-x-3 select-none">
                <div className="w-10 h-10 rounded-full bg-platinum text-midnight flex items-center justify-center border-2 border-midnight font-bold font-mono text-xs">HL</div>
                <div className="w-10 h-10 rounded-full bg-gray-300 text-midnight flex items-center justify-center border-2 border-midnight font-bold font-mono text-xs">CORP</div>
                <div className="w-10 h-10 rounded-full bg-zinc-400 text-midnight flex items-center justify-center border-2 border-midnight font-bold font-mono text-xs">INT</div>
              </div>

              <div className="space-y-2">
                <span className="block font-sans text-xs font-mono text-platinum/50 uppercase tracking-widest">
                  {lang === 'ID' ? 'INTEGRASI KEMITRAAN' : 'PARTNERSHIP OUTLINE'}
                </span>
                <p className="font-sans text-sm text-platinum/90 leading-relaxed md:max-w-sm">
                  {lang === 'ID'
                    ? 'Program Kemitraan Hanalog dirancang untuk melahirkan kemudahan operasional kargo besar demi meningkatkan daya saing logistik bisnis Anda secara masif.'
                    : 'The Hanalog Alliance framework is custom-formulated to maximize supply chain flexibility and drastically minimize freight overheads for high-volume traders.'}
                </p>
              </div>

              <div className="h-px bg-white/15" />

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <span className="block text-lg font-mono font-bold text-white">10kg+</span>
                  <span className="block text-[9px] text-platinum/55 uppercase font-mono mt-1">
                    {lang === 'ID' ? 'Kapasitas Minimum' : 'Min Capacity'}
                  </span>
                </div>
                <div>
                  <span className="block text-lg font-mono font-bold text-white">24/7</span>
                  <span className="block text-[9px] text-platinum/55 uppercase font-mono mt-1">
                    {lang === 'ID' ? 'Respons Tim' : 'Active Support'}
                  </span>
                </div>
                <div>
                  <span className="block text-lg font-mono font-bold text-white">0%</span>
                  <span className="block text-[9px] text-platinum/55 uppercase font-mono mt-1">
                    {lang === 'ID' ? 'Biaya Admin' : 'Extra Fees'}
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
