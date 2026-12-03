'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState, useCallback } from 'react';

const photos = [
  { src: '/gallery/kalnieciu-parkas (1).jpg', alt: { en: 'Kalniečių parkas entrance', zh: '公园入口' } },
  { src: '/gallery/kalnieciu-parkas (2).jpg', alt: { en: 'Park walking paths', zh: '公园步道' } },
  { src: '/gallery/kalnieciu-parkas (3).jpg', alt: { en: 'Green lawns and trees', zh: '草坪和树木' } },
  { src: '/gallery/kalnieciu-parkas (4).jpg', alt: { en: 'Park scenery', zh: '公园景色' } },
  { src: '/gallery/kalnieciu-parkas (5).jpg', alt: { en: 'Recreational area', zh: '休闲活动区' } },
  { src: '/gallery/kalnieciu-parkas (6).jpg', alt: { en: 'Nature views', zh: '自然景色' } },
  { src: '/gallery/kalnieciu-parkas (7).jpg', alt: { en: 'Park landscape', zh: '公园景观' } },
  { src: '/gallery/kalnieciu-parkas (8).jpg', alt: { en: 'Peaceful retreat', zh: '安静的绿地' } },
  { src: '/gallery/kalnieciu-parkas (9).jpg', alt: { en: 'Park amenities', zh: '公园设施' } },
  { src: '/gallery/kalnieciu-parkas (10).jpg', alt: { en: 'Outdoor activities', zh: '户外活动' } },
  { src: '/gallery/kalnieciu-parkas (11).jpg', alt: { en: 'Seasonal beauty', zh: '季节景色' } },
  { src: '/gallery/kalnieciu-parkas (12).jpg', alt: { en: 'Natural habitat', zh: '自然生境' } },
  { src: '/gallery/kalnieciu-parkas (13).jpg', alt: { en: 'Scenic views', zh: '风景' } },
  { src: '/gallery/kalnieciu-parkas (14).jpg', alt: { en: 'Park in autumn', zh: '秋天的公园' } },
];

const INITIAL_DISPLAY_COUNT = photos.length;

export default function Gallery() {
  const t = useTranslations('gallery');
  const language = useLocale() === 'zh' ? 'zh' : 'en';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [displayCount, setDisplayCount] = useState(INITIAL_DISPLAY_COUNT);

  const displayedPhotos = photos.slice(0, displayCount);
  const hasMore = displayCount < photos.length;

  const showMore = () => {
    setDisplayCount(photos.length);
  };

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  }, []);

  const openLightbox = () => setIsLightboxOpen(true);
  const closeLightbox = () => setIsLightboxOpen(false);

  return (
    <>
      <section id="gallery" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-display text-3xl sm:text-4xl font-semibold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('title')}
          </h2>
          <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
          <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

          <div className="relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {displayedPhotos.map((photo, i) => (
                <div
                  key={i}
                  className={`gallery-item relative group cursor-pointer ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                  onClick={() => {
                    setCurrentIndex(i);
                    openLightbox();
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt[language]}
                    className="w-full h-full object-cover rounded-lg"
                    style={{ minHeight: i === 0 ? '400px' : '180px' }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors rounded-lg flex items-end">
                    <p className="text-white text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      {photo.alt[language]}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={showMore}
                  className="px-6 py-2 rounded-lg font-medium transition-colors hover:opacity-90"
                  style={{ background: 'var(--accent)', color: 'white' }}
                >
                  {t('showMore') || 'Show More Photos'}
                </button>
              </div>
            )}

            <button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
              aria-label={language === 'zh' ? '上一张照片' : 'Previous photo'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-colors"
              aria-label={language === 'zh' ? '下一张照片' : 'Next photo'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <div className="flex justify-center mt-6 gap-4 items-center">
              <a
                href={t('mapsUrl')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                {t('viewAll')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={language === 'zh' ? '关闭大图' : 'Close lightbox'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={language === 'zh' ? '上一张照片' : 'Previous photo'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <img
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt[language]}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-4 w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            aria-label={language === 'zh' ? '下一张照片' : 'Next photo'}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {currentIndex + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  );
}
