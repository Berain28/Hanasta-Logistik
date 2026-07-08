import { CheckCircle2, Bookmark, Eye, Target, Compass, Award } from 'lucide-react';
import { translations } from '../translations';

interface AboutProps {
  lang: 'ID' | 'EN';
}

export default function About({ lang }: AboutProps) {
  const t = translations[lang];

  return (
    <section id="about" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Intro Highlight Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-midnight/60 block mb-3">
              {lang === 'ID' ? 'PROFIL PERUSAHAAN' : 'INSTITUTIONAL STATEMENT'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-midnight tracking-tight max-w-sm">
              {t.aboutTitle}
            </h2>
            <div className="h-1 w-12 bg-midnight/35 mt-6" />
          </div>
          
          <div className="lg:col-span-7">
            <p className="font-sans text-lg sm:text-xl text-midnight font-medium leading-relaxed">
              {t.aboutIntro}
            </p>
          </div>
        </div>

        {/* Vision & Mission Split Design Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-gray-100">
          
          {/* Vision column */}
          <div className="lg:col-span-5 bg-offwhite hover:bg-white p-8 sm:p-10 border border-gray-200 rounded-sm transition-all duration-300 space-y-6">
            <div className="w-10 h-10 bg-midnight text-platinum flex items-center justify-center rounded-sm">
              <Eye className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-2xl text-midnight tracking-tight">
                {t.aboutVisionTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                {t.aboutVisionDesc}
              </p>
            </div>
          </div>

          {/* Mission column */}
          <div className="lg:col-span-7 space-y-8 pl-0 lg:pl-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-midnight/10 text-midnight flex items-center justify-center rounded-sm">
                <Target className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="font-display font-semibold text-2xl text-midnight tracking-tight">
                {t.aboutMissionTitle}
              </h3>
            </div>

            <ul className="space-y-6">
              {[t.aboutMissionDesc1, t.aboutMissionDesc2, t.aboutMissionDesc3].map((mission, index) => (
                <li key={index} className="flex gap-4 items-start group">
                  <div className="w-6 h-6 border-2 border-midnight text-midnight flex items-center justify-center rounded-full text-xs font-mono font-bold shrink-0 mt-0.5 group-hover:bg-midnight group-hover:text-platinum transition-colors duration-300">
                    {index + 1}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/85 leading-relaxed">
                    {mission}
                  </p>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Why Choose Us - Harmony and Trust */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-24">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-midnight/55 block">
              {lang === 'ID' ? 'NILAI INTI PERUSAHAAN' : 'OUR CORE VALUE'}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-midnight tracking-tight">
              <span className="block">{t.aboutWhySubtitle}</span>
              <span className="block text-xl sm:text-2xl mt-1 text-midnight/70">{t.aboutWhyTitle}</span>
            </h3>
            <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed">
              {t.aboutWhyDesc}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 border border-gray-150 rounded-sm">
                <span className="block text-xl font-display font-bold text-midnight">99.8%</span>
                <span className="block text-xs font-mono text-charcoal/60 mt-1 uppercase">
                  {lang === 'ID' ? 'Kepatuhan Hukum' : 'LEGAL COMPLIANCE'}
                </span>
              </div>
              <div className="p-4 border border-gray-150 rounded-sm">
                <span className="block text-xl font-display font-bold text-midnight">100%</span>
                <span className="block text-xs font-mono text-charcoal/60 mt-1 uppercase">
                  {lang === 'ID' ? 'Asuransi Terjamin' : 'CARGO ASSURANCE'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden bg-midnight aspect-[4/3] shadow-2xl">
              {/* Symmetrical warehousing background URL */}
              <img
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1200&auto=format&fit=crop"
                alt="Professional Logistics Collaboration"
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700 contrast-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-midnight/15" />
              
              {/* Elegant absolute label overlay */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur shadow-md px-4 py-3 rounded-sm">
                <div className="flex gap-2 items-center">
                  <Award className="w-4 h-4 text-midnight" />
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-midnight">
                    {lang === 'ID' ? 'PRESTASI & PRESISI' : 'EXECUTIVE PRECISION'}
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
