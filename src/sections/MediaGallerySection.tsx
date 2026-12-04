import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, Play, Video, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ResilientImage } from '../components/ResilientImage';
import { GALLERY_ITEMS, MEDIA_CONFIG, type MediaGalleryItem } from '../data/media';
import { triggerHaptic } from '../utils/haptics';

interface MediaGallerySectionProps {
  hapticsEnabled: boolean;
}

function extractYoutubeEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    let videoId = '';
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }
    } else if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] || '';
    }
    if (!/^[A-Za-z0-9_-]{6,15}$/.test(videoId)) {
      return null;
    }
    return `https://www.youtube.com/embed/${videoId}?rel=0`;
  } catch {
    return null;
  }
}

export const MediaGallerySection: React.FC<MediaGallerySectionProps> = ({ hapticsEnabled }) => {
  const [category, setCategory] = useState<'all' | MediaGalleryItem['category']>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [videoInputError, setVideoInputError] = useState('');
  const [activeEmbedUrl, setActiveEmbedUrl] = useState<string | null>(
    extractYoutubeEmbedUrl(MEDIA_CONFIG.youtubeEmbedUrl)
  );

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => category === 'all' || item.category === category
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleLoadPreviewVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const embed = extractYoutubeEmbedUrl(customVideoUrl);
    if (!embed) {
      triggerHaptic('error', hapticsEnabled);
      setVideoInputError(
        'Vui lòng nhập liên kết YouTube hợp lệ (VD: https://www.youtube.com/watch?v=... hoặc https://youtu.be/...).'
      );
      return;
    }
    triggerHaptic('success', hapticsEnabled);
    setVideoInputError('');
    setActiveEmbedUrl(embed);
  };

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="hinh-anh-video"
      className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.36 }}
            className="hubs-glass rounded-2xl border p-5 sm:p-6 space-y-2.5 max-w-2xl"
          >
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              04. Hình ảnh & Video minh họa sản phẩm
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Không gian tự học, bảng mica QR & giao diện HUBS
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {MEDIA_CONFIG.galleryNote}
            </p>
          </motion.div>

          <div
            role="tablist"
            aria-label="Lọc thư viện hình ảnh"
            className="inline-flex flex-wrap items-center p-1.5 rounded-2xl hubs-glass border gap-1 self-start lg:self-auto"
          >
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'Không gian học', label: 'Không gian học' },
                { id: 'Thiết bị QR', label: 'Thiết bị QR' },
                { id: 'Giao diện HUBS', label: 'Giao diện HUBS' },
              ] as const
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setCategory(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="media-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-slate-950 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Media Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {filteredItems.map((item, idx) => {
            const colSpan =
              item.id === 'gallery-ui' && category === 'all'
                ? 'md:col-span-8'
                : item.id === 'gallery-qr' && category === 'all'
                ? 'md:col-span-4'
                : 'md:col-span-4';

            return (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.34, delay: idx * 0.05 }}
                className={`${colSpan} group rounded-2xl border hubs-glass overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-shadow`}
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setLightboxIndex(idx);
                  }}
                  className="relative w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                  aria-label={`Xem phóng to ${item.title}`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-slate-950/70 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {item.category} · {item.isConceptPlaceholder ? 'Ảnh minh họa ý tưởng' : 'Ảnh thực tế tại ULIS'}
                    </p>
                    <h3 className="mt-1 text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>

        {/* Responsive 16:9 YouTube Player Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.38 }}
          className="rounded-2xl border hubs-glass p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-md"
        >
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Video className="w-4 h-4" style={{ color: 'var(--hubs-accent)' }} aria-hidden="true" />
              <span>Video giới thiệu dự án · Tỷ lệ 16:9</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {MEDIA_CONFIG.videoTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {MEDIA_CONFIG.videoDescription}
            </p>

            {/* Configurable URL preview form for presentation */}
            <form onSubmit={handleLoadPreviewVideo} className="space-y-2.5 pt-2">
              <label
                htmlFor="hubs-youtube-url"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Chèn liên kết YouTube để phát thử khi thuyết trình
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="hubs-youtube-url"
                  type="url"
                  value={customVideoUrl}
                  onChange={(e) => setCustomVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--hubs-primary)',
                    color: 'var(--hubs-primary-contrast)',
                  }}
                >
                  Nạp video
                </button>
              </div>
              {activeEmbedUrl && (
                <button
                  type="button"
                  onClick={() => {
                    triggerHaptic('light', hapticsEnabled);
                    setActiveEmbedUrl(null);
                    setCustomVideoUrl('');
                  }}
                  className="text-xs font-semibold underline text-slate-600 dark:text-slate-300 hover:opacity-80"
                >
                  Quay lại video Demo tích hợp sẵn
                </button>
              )}
              {videoInputError && (
                <p className="text-xs text-red-600 dark:text-red-400">{videoInputError}</p>
              )}
            </form>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 relative">
              {activeEmbedUrl ? (
                <iframe
                  src={activeEmbedUrl}
                  title={MEDIA_CONFIG.videoTitle}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : MEDIA_CONFIG.localDemoVideoUrl ? (
                <video
                  src={MEDIA_CONFIG.localDemoVideoUrl}
                  poster={MEDIA_CONFIG.videoCoverUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover bg-slate-950"
                >
                  Trình duyệt của bạn chưa hỗ trợ phát video HTML5.
                </video>
              ) : (
                <div className="relative w-full h-full">
                  <ResilientImage
                    src={MEDIA_CONFIG.videoCoverUrl}
                    alt="Khung chờ video giới thiệu HUBS"
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/30 flex flex-col items-center justify-center p-6 text-center text-white">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center mb-3 shadow-lg"
                      style={{
                        backgroundColor: 'var(--hubs-accent)',
                        color: 'var(--hubs-accent-contrast)',
                      }}
                    >
                      <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                    </div>
                    <p className="text-sm sm:text-base font-semibold max-w-md">
                      Khung phát video YouTube đang ở trạng thái cấu hình mẫu
                    </p>
                    <p className="mt-1.5 text-xs text-slate-300 max-w-md">
                      Dán liên kết YouTube ở cột bên trái hoặc cập nhật biến{' '}
                      <code className="font-mono-tabular text-white">youtubeEmbedUrl</code> trong tệp cấu hình media.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal (portaled to document.body to stay above sticky Navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeLightboxItem && lightboxIndex !== null && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm no-print"
                role="dialog"
                aria-modal="true"
                aria-label={activeLightboxItem.title}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="relative w-full max-w-4xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl"
                >
                  <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {activeLightboxItem.category} · {lightboxIndex + 1}/{filteredItems.length}
                      </p>
                      <h3 className="text-sm sm:text-base font-bold truncate text-slate-950 dark:text-white">
                        {activeLightboxItem.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Đóng hộp xem ảnh"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="relative aspect-[16/10] bg-slate-950">
                    <ResilientImage
                      src={activeLightboxItem.imageUrl}
                      alt={activeLightboxItem.alt}
                      eager
                      className="w-full h-full object-contain"
                    />
                    {filteredItems.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex(
                              (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                            )
                          }
                          aria-label="Ảnh trước"
                          className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-slate-950/75 text-white flex items-center justify-center hover:bg-slate-950"
                        >
                          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                          }
                          aria-label="Ảnh tiếp theo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-slate-950/75 text-white flex items-center justify-center hover:bg-slate-950"
                        >
                          <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                    {activeLightboxItem.caption}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
