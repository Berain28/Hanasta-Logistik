import React, { useState, FormEvent } from 'react';
import { Phone, Mail, Instagram, MessageSquare, Ship, Check, AlertCircle } from 'lucide-react';
import { translations } from '../translations';

interface ContactProps {
  lang: 'ID' | 'EN';
}

export default function Contact({ lang }: ContactProps) {
  const t = translations[lang];

  // Forms state for pre-filled WhatsApp generator
  const [weight, setWeight] = useState<number>(100);
  const [origin, setOrigin] = useState<string>('');
  const [destination, setDestination] = useState<string>('');
  const [serviceType, setServiceType] = useState<string>('Laut (Cargo / Sea Freight)');
  const [companyName, setCompanyName] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const isAirMode = serviceType.toLowerCase().includes('udara') || serviceType.toLowerCase().includes('air');
  const minWeightRequired = isAirMode ? 10 : 100;

  const sendWhatsAppInquiry = (e: FormEvent) => {
    e.preventDefault();
    const isAirMode = serviceType.toLowerCase().includes('udara') || serviceType.toLowerCase().includes('air');
    const minWeightRequired = isAirMode ? 10 : 100;
    
    if (weight < minWeightRequired) {
      setErrorMessage(t.contactMinWeightAlert);
      return;
    }
    setErrorMessage('');

    const formattedWeight = `${weight} kg`;
    const heading = lang === 'ID' 
      ? `Halo Hanasta Logistics (Hanalog.id), Saya ingin mengajukan konsultasi kargo B2B:` 
      : `Hello Hanasta Logistics (Hanalog.id), I would like to request a bespoke B2B cargo consultation:`;

    const detailName = companyName ? `\n- Perusahaan: ${companyName}` : '';
    const text = `${heading}\n- Asal: ${origin || '-'}\n- Tujuan: ${destination || '-'}\n- Estimasi Berat: ${formattedWeight}\n- Mode Pengiriman: ${serviceType}${detailName}`;
    
    // Encoded for URL
    const waUrl = `https://wa.me/6282297006099?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const openDirectWhatsAppTracking = () => {
    const text = lang === 'ID'
      ? `Halo Hanasta Logistics (Hanalog.id), saya ingin melacak kargo aktif saya. Berikut detailnya:`
      : `Hello Hanasta Logistics (Hanalog.id), I would like to track my active cargo shipment. Here are the details:`;
    const waUrl = `https://wa.me/6282297006099?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <div className="inline-block h-[1px] w-12 bg-midnight mb-6" />
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-midnight tracking-tight">
            {t.contactTitle}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/85 mt-4">
            {t.contactSubtitle}
          </p>
        </div>

        {/* Contact Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct info, Socials, Tracking explanation */}
          <div className="lg:col-span-6 space-y-10">
            
            {/* Direct Line Cards */}
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-midnight/60 block">
                {t.contactDirectLine}
              </span>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/6282297006099"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-5 p-5 border border-gray-200 hover:border-midnight/50 bg-offwhite hover:bg-white rounded-sm group transition-all duration-300"
              >
                <div className="w-12 h-12 bg-midnight text-platinum flex items-center justify-center rounded-sm transition-transform duration-350 group-hover:scale-110">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] text-charcoal/60 uppercase tracking-wider">WhatsApp Hot-Line</span>
                  <span className="block font-sans text-base font-bold text-midnight group-hover:underline">
                    +62 822-9700-6099
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:hanastalogistics@gmail.com"
                className="flex items-center gap-5 p-5 border border-gray-200 hover:border-midnight/50 bg-offwhite hover:bg-white rounded-sm group transition-all duration-300"
              >
                <div className="w-12 h-12 bg-midnight text-platinum flex items-center justify-center rounded-sm transition-transform duration-350 group-hover:scale-110">
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] text-charcoal/60 uppercase tracking-wider">Email Inquiry</span>
                  <span className="block font-sans text-base font-bold text-midnight group-hover:underline">
                    hanastalogistics@gmail.com
                  </span>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href="https://instagram.com/hanalog.id"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-5 p-5 border border-gray-200 hover:border-midnight/50 bg-offwhite hover:bg-white rounded-sm group transition-all duration-300"
              >
                <div className="w-12 h-12 bg-midnight text-platinum flex items-center justify-center rounded-sm transition-transform duration-350 group-hover:scale-110">
                  <Instagram className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] text-charcoal/60 uppercase tracking-wider">Direct Socials</span>
                  <span className="block font-sans text-base font-bold text-midnight group-hover:underline">
                    @hanalog.id
                  </span>
                </div>
              </a>

            </div>

            {/* Exclusive Tracking Explanation */}
            <div className="border border-gray-200/50 p-6 sm:p-8 rounded-sm space-y-4 bg-offwhite/50 select-none">
              <h3 className="font-display font-bold text-lg text-midnight tracking-tight">
                {t.contactTrackCargoTitle}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                {t.contactTrackCargoDesc}
              </p>
              
              <button
                onClick={openDirectWhatsAppTracking}
                className="w-full flex items-center justify-center gap-2.5 bg-midnight text-platinum hover:bg-midnight/95 text-xs font-mono uppercase tracking-widest font-extrabold py-3.5 px-6 rounded-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t.contactTrackCTA}</span>
              </button>
            </div>

          </div>

          {/* Right Column: Premium Quote/Consultation Simulator App */}
          <div className="lg:col-span-6 bg-offwhite border border-gray-200 p-8 rounded-sm space-y-6">
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-xl text-midnight tracking-tight">
                {t.contactFormCargoTitle}
              </h3>
              <div className="h-[2px] w-8 bg-midnight/35 rounded-full" />
            </div>

            <form onSubmit={sendWhatsAppInquiry} className="space-y-5">
              
              {/* Weight selection */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-charcoal/80 uppercase tracking-wider font-bold">
                  {t.contactWeightLabel}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min={minWeightRequired}
                    placeholder={minWeightRequired.toString()}
                    value={weight || ''}
                    onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                    className="w-full p-3.5 bg-white border border-gray-200 rounded-sm text-midnight text-sm font-sans font-bold focus:outline-none focus:border-midnight/70 transition-colors"
                    required
                  />
                  <span className="absolute right-4 top-3.5 text-xs font-sans font-bold text-charcoal">
                    KG
                  </span>
                </div>
                {weight < minWeightRequired && weight > 0 && (
                  <div className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
                    <AlertCircle className="w-4 h-4" />
                    <span>{t.contactMinWeightAlert}</span>
                  </div>
                )}
              </div>

              {/* Origin Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-charcoal/80 uppercase tracking-wider font-bold">
                  {t.contactOriginLabel}
                </label>
                <input
                  type="text"
                  placeholder={lang === 'ID' ? 'Contoh: Jakarta (Tanjung Priok)' : 'e.g., Singapore Port'}
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full p-3.5 bg-white border border-gray-200 rounded-sm text-midnight text-sm font-sans focus:outline-none focus:border-midnight/70 transition-colors"
                  required
                />
              </div>

              {/* Destination Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-charcoal/80 uppercase tracking-wider font-bold">
                  {t.contactDestinationLabel}
                </label>
                <input
                  type="text"
                  placeholder={lang === 'ID' ? 'Contoh: Surabaya, Maluku, Hamburg' : 'e.g., Surabaya, Tokyo port'}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full p-3.5 bg-white border border-gray-200 rounded-sm text-midnight text-sm font-sans focus:outline-none focus:border-midnight/70 transition-colors"
                  required
                />
              </div>

              {/* Service Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-charcoal/80 uppercase tracking-wider font-bold">
                  {t.contactServiceTypeLabel}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full p-3.5 bg-white border border-gray-200 rounded-sm text-midnight text-sm font-sans focus:outline-none focus:border-midnight/70 transition-colors cursor-pointer"
                >
                  <option value="Darat (Trucking Bulk)">{lang === 'ID' ? 'Darat (Truk Skala Besar / Trucking)' : 'Land (Freight Trucking)'}</option>
                  <option value="Laut (Cargo Container / Sea Freight)">{lang === 'ID' ? 'Laut (Kontainer / Sea Freight)' : 'Sea Cargo (Container Freight)'}</option>
                  <option value="Udara (Air Freight)">{lang === 'ID' ? 'Udara (Air Freight)' : 'Air Cargo (Air Freight)'}</option>
                </select>
              </div>

              {/* Company Name */}
              <div className="space-y-2">
                <label className="block text-xs font-mono text-charcoal/80 uppercase tracking-wider font-bold">
                  {lang === 'ID' ? 'Nama Perusahaan (Opsional)' : 'Corporate Name (Optional)'}
                </label>
                <input
                  type="text"
                  placeholder={lang === 'ID' ? 'Contoh: PT Swadaya Abadi' : 'e.g., Acme Corporation'}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full p-3.5 bg-white border border-gray-200 rounded-sm text-midnight text-sm font-sans focus:outline-none focus:border-midnight/70 transition-colors"
                />
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                disabled={weight < minWeightRequired}
                className={`w-full flex items-center justify-center gap-3 bg-midnight text-white text-xs font-mono uppercase tracking-widest font-extrabold py-4 px-6 rounded-sm transition-all shadow ${
                  weight < minWeightRequired 
                    ? 'opacity-50 cursor-not-allowed bg-gray-300 text-gray-500' 
                    : 'hover:bg-midnight/95 hover:shadow-md cursor-pointer'
                }`}
              >
                <span>{t.contactSubmitWhatsApp}</span>
                <Phone className="w-4 h-4" />
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
