import { Compass, Globe, Anchor, ArrowRight, Truck, Ship, Plane } from 'lucide-react';
import { translations } from '../translations';

interface ServicesProps {
  lang: 'ID' | 'EN';
  scrollToSection: (id: string) => void;
}

export default function Services({ lang, scrollToSection }: ServicesProps) {
  const t = translations[lang];

  return (
    <section id="services" className="py-24 sm:py-32 bg-offwhite border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="inline-block h-[1px] w-12 bg-midnight mb-6" />
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight">
            {t.servicesTitle}
          </h2>
          <p className="font-sans text-base sm:text-lg text-charcoal/80 mt-4 max-w-2xl">
            {t.servicesSubtitle}
          </p>
        </div>

        {/* Services Cards Grid with clean geometric border division */}
        <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-200 rounded-sm bg-white overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {/* Card 1: Darat, Laut, Udara */}
          <div className="p-8 lg:p-10 flex flex-col justify-between hover:bg-gray-50/50 transition-colors duration-300 group">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-gray-50 text-midnight flex items-center justify-center rounded-sm border border-gray-100 group-hover:bg-midnight group-hover:text-platinum transition-all duration-300">
                <Truck className="w-6 h-6 stroke-[1.25]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-medium text-lg text-midnight tracking-tight">
                  {t.service1Title}
                </h3>
                <p className="font-sans text-xs text-charcoal/80 leading-relaxed">
                  {t.service1Desc}
                </p>
              </div>
            </div>
            
            <div className="pt-8 mt-8 border-t border-gray-100 flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-midnight/40 group-hover:text-midnight transition-colors duration-300">
              <div className="flex gap-2.5 mr-auto">
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">LAND</span>
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">SEA</span>
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">AIR</span>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

          {/* Card 2: Global Reach */}
          <div className="p-8 lg:p-10 flex flex-col justify-between hover:bg-gray-50/50 transition-colors duration-300 group">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-gray-50 text-midnight flex items-center justify-center rounded-sm border border-gray-100 group-hover:bg-midnight group-hover:text-platinum transition-all duration-300">
                <Globe className="w-6 h-6 stroke-[1.25]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-medium text-lg text-midnight tracking-tight">
                  {t.service2Title}
                </h3>
                <p className="font-sans text-xs text-charcoal/80 leading-relaxed">
                  {t.service2Desc}
                </p>
              </div>
            </div>
            
            <div className="pt-8 mt-8 border-t border-gray-100 flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-midnight/40 group-hover:text-midnight transition-colors duration-300">
              <div className="flex gap-2.5 mr-auto">
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">GLOBAL</span>
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">EXPORT</span>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

          {/* Card 3: Layanan Eksklusif */}
          <div className="p-8 lg:p-10 flex flex-col justify-between hover:bg-gray-50/50 transition-colors duration-300 group">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-gray-50 text-midnight flex items-center justify-center rounded-sm border border-gray-100 group-hover:bg-midnight group-hover:text-platinum transition-all duration-300">
                <Compass className="w-6 h-6 stroke-[1.25]" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-medium text-lg text-midnight tracking-tight">
                  {t.service3Title}
                </h3>
                <p className="font-sans text-xs text-charcoal/80 leading-relaxed">
                  {t.service3Desc}
                </p>
              </div>
            </div>
            
            <div className="pt-8 mt-8 border-t border-gray-100 flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-midnight/40 group-hover:text-midnight transition-colors duration-300">
              <div className="flex gap-2.5 mr-auto">
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">CONCIERGE</span>
                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded-sm">SECURE</span>
              </div>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
            </div>
          </div>

        </div>

        {/* Secondary luxury illustration with container ship content (from Slide 6 & Page 13 url list) */}
        <div className="mt-16 lg:mt-24 bg-white border border-gray-200 p-6 sm:p-10 rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#94a3b8] block">
              {lang === 'ID' ? 'KAPASITAS ARMADA' : 'FLEET CAPACITY'}
            </span>
            <h3 className="font-display font-semibold text-2xl text-midnight tracking-tight">
              {lang === 'ID' ? 'Kapasitas Masif Tanpa Batas Ruang' : 'Massive Capacity Without Space Barriers'}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
              {lang === 'ID' 
                ? 'Kami merancang rute kargo khusus mulai dari 10 kg (Udara) dan 100 kg (Darat/Laut) dengan armada modern yang tangguh. Melayani integrasi pengapalan dari pelabuhan internasional hingga distribusi pulau terdepan dengan kepatuhan hukum penuh.'
                : 'We design dedicated cargo lanes starting from 10 kg (Air) and 100 kg (Land/Sea) with highly robust modern fleets. Managing vessel consolidation from deep water shipping hubs all the way to outermost islands with perfect legal frameworks.'}
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-midnight hover:text-midnight/75 transition-colors group cursor-pointer"
            >
              <span>{lang === 'ID' ? 'Konsultasi Penawaran Kargo' : 'Inquire Corporate Cargo'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
          
          <div className="lg:col-span-5 relative overflow-hidden rounded-sm bg-midnight aspect-[16/10] sm:aspect-[21/9] lg:aspect-[4/3]">
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop" 
              alt="Cargo Container Logistics Warehouse Operations" 
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 brightness-95 hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-midnight/10 hover:bg-transparent transition-all duration-500" />
          </div>
        </div>

      </div>
    </section>
  );
}
