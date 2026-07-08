import { useState, useRef } from 'react';
import { ArrowUpRight, Clock, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { translations, staticArticles } from '../translations';

interface ArticlesProps {
  lang: 'ID' | 'EN';
}

export default function Articles({ lang }: ArticlesProps) {
  const t = translations[lang];
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Map articles to static images curated for B2B Logistics feel
  const articleImages: Record<string, string> = {
    'art-1': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=630&q=80', // Warehouse pallets & symmetry
    'art-2': 'https://images.unsplash.com/photo-1549194388-f61be84a6e9e?auto=format&fit=crop&w=630&q=80', // Remote marine shipping point
    'art-3': 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=630&q=80', // Cargo ship on high contrast waters
    'art-4': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=630&q=80', // Data Analytics
    'art-5': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=630&q=80', // Insurance Business
    'art-6': 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=630&q=80', // Technology Sensors
    'art-7': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=630&q=80', // Logistics Strategy
  };

  const selectedArticle = selectedArticleId ? staticArticles.find(a => a.id === selectedArticleId) : null;
  const modalImageUrl = selectedArticleId ? articleImages[selectedArticleId] : '';

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section id="articles" className="py-24 sm:py-32 bg-offwhite border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 lg:mb-24">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-bold tracking-[0.3em] text-midnight uppercase block">
              {lang === 'ID' ? 'PUBLIKASI KAMI' : 'OUR JOURNAL'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-midnight tracking-tight">
              {t.articlesTitle}
            </h2>
            <div className="h-[1px] w-12 bg-midnight/30 mt-2" />
            <p className="font-sans text-xs sm:text-sm text-charcoal/80">
              {t.articlesSubtitle}
            </p>
          </div>

          <div className="mt-8 md:mt-0 flex flex-col sm:flex-row sm:items-center justify-between md:justify-end gap-6 w-full md:w-auto">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-[#94a3b8] uppercase">
              <span>{staticArticles.length} {lang === 'ID' ? 'ARTIKEL TERSEDIA' : 'COMPILATIONS AVAILABLE'}</span>
            </div>
            {/* Scroll Navigation */}
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button 
                onClick={scrollLeft}
                className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center text-midnight hover:bg-midnight hover:text-white transition-colors cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={scrollRight}
                className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center text-midnight hover:bg-midnight hover:text-white transition-colors cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Blog Cards Row */}
        <div className="-mx-6 px-6 lg:-mx-12 lg:px-12 relative overflow-hidden">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {staticArticles.map((article) => {
              const title = lang === 'ID' ? article.titleID : article.titleEN;
              const desc = lang === 'ID' ? article.descID : article.descEN;
              const readTime = lang === 'ID' ? article.readTimeID : article.readTimeEN;
              const imageUrl = articleImages[article.id];

              return (
                <article 
                  key={article.id} 
                  onClick={() => setSelectedArticleId(article.id)}
                  className="bg-white border border-gray-200 rounded-sm flex flex-col justify-between transition-colors duration-300 hover:border-midnight group cursor-pointer snap-start shrink-0 w-[85vw] sm:w-[320px] md:w-[380px]"
                >
                  <div className="flex flex-col h-full">
                    {/* Thumbnail Cover */}
                    <div className="relative overflow-hidden bg-midnight aspect-[16/10] shrink-0">
                      <img
                        src={imageUrl}
                        alt={title}
                        className="absolute inset-0 w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 transition-all duration-700 ease-out"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/30 via-transparent to-transparent" />
                      
                      {/* Tag badge */}
                      <span className="absolute top-4 left-4 bg-midnight/90 text-platinum text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-sm">
                        {article.tag}
                      </span>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 lg:p-8 space-y-4 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs font-mono text-charcoal/50">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{readTime}</span>
                        </div>
                        <span>•</span>
                        <span>{article.id.toUpperCase()}</span>
                      </div>

                      <h3 className="font-display font-semibold text-lg lg:text-xl text-midnight tracking-tight group-hover:text-midnight/80 transition-colors leading-snug">
                        {title}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm text-charcoal/85 leading-relaxed line-clamp-3">
                        {desc}
                      </p>
                      
                      {/* Flex spacer to push footer down */}
                      <div className="flex-1" />
                    </div>
                  </div>

                  {/* Footer readmore anchor */}
                  <div className="px-6 lg:px-8 pb-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono font-bold tracking-widest text-[#94a3b8] group-hover:text-midnight uppercase transition-colors shrink-0 mt-auto">
                    <span>{t.articleMore}</span>
                    <div className="w-8 h-8 rounded-full border border-gray-150 group-hover:border-midnight group-hover:bg-midnight group-hover:text-platinum flex items-center justify-center transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

      </div>

      {/* Article Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-midnight/80 backdrop-blur-sm"
            onClick={() => setSelectedArticleId(null)}
          />
          
          {/* Modal Container */}
          <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl flex flex-col max-h-full overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedArticleId(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 hover:bg-white text-midnight flex items-center justify-center rounded-full shadow-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Scrollable Content */}
            <div className="overflow-y-auto w-full h-full">
              {/* Header Image */}
              <div className="relative h-64 sm:h-80 w-full bg-midnight">
                <img 
                  src={modalImageUrl} 
                  alt="Article Cover" 
                  className="w-full h-full object-cover grayscale brightness-90"
                />
              </div>

              {/* Text Layout */}
              <div className="p-6 sm:p-10 md:p-16 w-full max-w-3xl mx-auto">
                <span className="inline-block px-3 py-1 bg-gray-100 text-[10px] font-mono tracking-widest uppercase text-midnight/70 mb-6">
                  {selectedArticle.tag}
                </span>

                <h2 className="font-display text-3xl md:text-5xl font-bold text-midnight tracking-tight leading-[1.1] mb-6">
                  {lang === 'ID' ? selectedArticle.titleID : selectedArticle.titleEN}
                </h2>

                <div className="flex items-center gap-4 text-xs font-mono text-charcoal/50 mb-10 pb-10 border-b border-gray-200">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{lang === 'ID' ? selectedArticle.readTimeID : selectedArticle.readTimeEN}</span>
                  </div>
                  <span>•</span>
                  <span>HANALOG.ID EDITORIAL</span>
                </div>

                <div className="prose prose-sm md:prose-base prose-slate max-w-none font-sans text-charcoal/90 leading-loose">
                  <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 text-midnight/80">
                    {lang === 'ID' ? selectedArticle.descID : selectedArticle.descEN}
                  </p>
                  <p>
                    {lang === 'ID' ? selectedArticle.contentID : selectedArticle.contentEN}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
