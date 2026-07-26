import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera, Folder, ChevronLeft, X, Maximize2,
  Sparkles, Download, ChevronRight, Image as ImageIcon
} from 'lucide-react';
import { GalleryItem } from '../types';
import { getPortfolioData, subscribeToDataStore } from '../lib/dataStore';

interface GalleryProps {
  isDarkMode: boolean;
}

export default function Gallery({ isDarkMode }: GalleryProps) {
  const [items, setItems] = useState<GalleryItem[]>(getPortfolioData().galleryData || []);
  const [albumOpen, setAlbumOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToDataStore((newData) => {
      setItems([...(newData.galleryData || [])]);
    });
    return () => unsubscribe();
  }, []);

  // All IDE Bootcamp items for when album is open
  const albumItems = items.filter(
    (item) => item.category?.toLowerCase() === 'ide bootcamp 2026'
  );

  // Cover image is first image, fallback to a placeholder
  const coverImage = albumItems.length > 0 ? albumItems[0].imageUrl : null;

  // Lightbox active item
  const activeLightboxItem = lightboxIndex !== null ? albumItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-[92%] max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
            <Camera className="h-3.5 w-3.5" />
            <span>PHOTO & WORK GALLERY</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
            Photo & Activity Gallery
          </h2>
          <p className={`mt-2 text-sm max-w-xl ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Photos from the IDE Bootcamp 2026 organized by Ministry of Education & AICTE.
          </p>
        </div>

        {/* Album View (Default) */}
        {!albumOpen && (
          <div className="max-w-sm mx-auto sm:mx-0">
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => setAlbumOpen(true)}
              className={`group relative rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                isDarkMode
                  ? 'bg-zinc-900/80 border-zinc-800/80 hover:border-cyan-500/50 hover:shadow-cyan-950/30'
                  : 'bg-white border-zinc-200 hover:border-cyan-400 hover:shadow-xl'
              }`}
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] bg-zinc-950 overflow-hidden">
                {coverImage ? (
                  <img
                    src={coverImage}
                    alt="IDE Bootcamp 2026"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                    <Sparkles className="h-12 w-12 text-cyan-400 opacity-60" />
                  </div>
                )}
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent" />

                {/* Album Icon + Count */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30 backdrop-blur-md">
                      <Folder className="h-5 w-5 text-cyan-300" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white drop-shadow-lg">
                        IDE Bootcamp 2026
                      </h3>
                      <span className="text-[11px] font-mono text-cyan-200/80">
                        {albumItems.length} photos
                      </span>
                    </div>
                  </div>
                  <div className="p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                    <ChevronRight className="h-4 w-4 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Inner Album View (Opened) */}
        {albumOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Back Button + Album Header */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAlbumOpen(false)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-600 hover:text-zinc-900 hover:border-zinc-300'
                }`}
                aria-label="Back to albums"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div>
                <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-zinc-900'}`}>
                  IDE Bootcamp 2026
                </h3>
                <span className={`text-xs font-mono ${isDarkMode ? 'text-zinc-500' : 'text-zinc-500'}`}>
                  {albumItems.length} photos
                </span>
              </div>
            </div>

            {/* Image Grid */}
            {albumItems.length === 0 ? (
              <div className={`p-12 rounded-3xl border text-center ${
                isDarkMode ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-600'
              }`}>
                <Camera className="h-10 w-10 mx-auto text-zinc-500 mb-3" />
                <p className="font-semibold text-sm">No images in this album.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {albumItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative aspect-[4/3] rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                      isDarkMode
                        ? 'bg-zinc-900/80 border-zinc-800/80 hover:border-cyan-500/50 hover:shadow-cyan-950/30'
                        : 'bg-white border-zinc-200 hover:border-cyan-400 hover:shadow-xl'
                    }`}
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center">
                        <ImageIcon className="h-8 w-8 text-zinc-600 mb-1" />
                        <span className="text-[10px] font-mono text-zinc-500">No Image</span>
                      </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-2.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 backdrop-blur-md transform scale-90 group-hover:scale-100 transition-transform">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      {(() => {
        if (lightboxIndex === null || !activeLightboxItem) return null;
        return (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Lightbox */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-zinc-900 text-white hover:bg-red-500 hover:text-white border border-zinc-700 z-[101] cursor-pointer transition-colors duration-200"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev Image Button */}
            {albumItems.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const prev = lightboxIndex === 0 ? albumItems.length - 1 : lightboxIndex - 1;
                  setLightboxIndex(prev);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 text-white border border-zinc-700 hover:bg-cyan-500 hover:text-black z-[101] transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Next Image Button */}
            {albumItems.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const next = lightboxIndex === albumItems.length - 1 ? 0 : lightboxIndex + 1;
                  setLightboxIndex(next);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-zinc-900/80 text-white border border-zinc-700 hover:bg-cyan-500 hover:text-black z-[101] transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[90vh] flex flex-col items-center justify-center space-y-4 p-2 relative z-10"
            >
              {activeLightboxItem.imageUrl ? (
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.title}
                  className="max-h-[72vh] max-w-full rounded-2xl object-contain border border-zinc-700 shadow-2xl"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-64 h-64 bg-zinc-900 rounded-2xl flex items-center justify-center border border-zinc-700">
                  <Sparkles className="h-12 w-12 text-cyan-400 opacity-60" />
                </div>
              )}

              <div className="w-full max-w-2xl text-center space-y-2 bg-zinc-950/80 p-4 rounded-2xl border border-zinc-700/80 backdrop-blur-md">
                <div className="flex items-center justify-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {activeLightboxItem.category || 'General'}
                  </span>
                  <h3 className="text-lg font-bold text-white">{activeLightboxItem.title}</h3>
                </div>

                {activeLightboxItem.caption && (
                  <p className="text-xs text-zinc-300">{activeLightboxItem.caption}</p>
                )}

                <div className="pt-2 flex items-center justify-center gap-4 text-xs">
                  <a
                    href={activeLightboxItem.imageUrl}
                    download={activeLightboxItem.title}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-cyan-400 hover:underline font-mono text-[11px]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Original</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}

