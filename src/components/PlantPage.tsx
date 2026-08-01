import React from 'react';
import { PlantData } from '../types';
import {
  Edit3,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Image as ImageIcon,
  Sparkles,
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  RotateCcw,
  PlusCircle,
  Leaf,
  Lock
} from 'lucide-react';

interface PlantPageProps {
  plant: PlantData;
  currentIndex: number; // 0 to 9
  totalPlants: number;
  onPrev: () => void;
  onNext: () => void;
  onGoToToc: () => void;
  onEditPlant: (plant: PlantData) => void;
  onToggleBookmark: (plantId: number) => void;
  isAdmin?: boolean;
}

export const PlantPage: React.FC<PlantPageProps> = ({
  plant,
  currentIndex,
  totalPlants,
  onPrev,
  onNext,
  onGoToToc,
  onEditPlant,
  onToggleBookmark,
  isAdmin = false,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto my-6 font-sans">
      {/* Top Page Navigation Bar */}
      <div className="flex items-center justify-between mb-4 px-2 text-xs text-emerald-900 font-semibold">
        <button
          onClick={onGoToToc}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100/90 hover:bg-amber-200 text-emerald-950 border border-emerald-900/10 transition shadow-xs cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Talaan ng Nilalaman</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-900 text-amber-100 font-serif text-xs font-bold shadow-xs">
            Halaman {currentIndex + 1} / {totalPlants}
          </span>
          <button
            onClick={() => onToggleBookmark(plant.id)}
            className={`p-1.5 rounded-xl border transition cursor-pointer ${
              plant.isBookmarked
                ? 'bg-amber-400 text-emerald-950 border-amber-500'
                : 'bg-amber-100/80 text-emerald-800 border-emerald-900/10 hover:bg-amber-200'
            }`}
            title={plant.isBookmarked ? 'I-unbookmark' : 'I-bookmark ang pahinang ito'}
          >
            {plant.isBookmarked ? (
              <BookmarkCheck className="w-4 h-4 fill-emerald-950" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main Digital Booklet Book Spread */}
      <div className="bg-amber-50/95 rounded-3xl shadow-2xl border-2 border-emerald-900/15 overflow-hidden relative">
        {/* Book Spine Center Line for desktop */}
        <div className="hidden lg:block absolute inset-y-0 left-1/2 w-8 -ml-4 bg-gradient-to-r from-transparent via-emerald-950/10 to-transparent pointer-events-none z-10" />

        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative z-0">
          {/* LEFT PAGE: Image & Primary Identifiers */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Header: Local & Scientific Names */}
            <div className="space-y-3 bg-white/70 p-5 rounded-2xl border border-emerald-900/10 relative">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Halaman #{plant.id}
                </span>
                {isAdmin && (
                  <button
                    onClick={() => onEditPlant(plant)}
                    className="flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 bg-emerald-200/60 hover:bg-emerald-200 px-2.5 py-1 rounded-lg transition cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>I-edit</span>
                  </button>
                )}
              </div>

              {/* Subtopic 2: Lokal na Pangalan */}
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-700/80 tracking-wider block">
                  2. Lokal na Pangalan
                </span>
                <h1 className="font-serif font-black text-2xl sm:text-3xl text-emerald-950 leading-tight">
                  {plant.lokalNaPangalan || (
                    <span className="text-amber-700/60 italic font-normal text-xl">
                      (Walang nakalagay na pangalan)
                    </span>
                  )}
                </h1>
              </div>

              {/* Subtopic 3: Siyentipiko na Pangalan */}
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-700/80 tracking-wider block">
                  3. Siyentipiko na Pangalan
                </span>
                <p className="font-serif italic text-base sm:text-lg text-emerald-800 font-medium">
                  {plant.siyentipikoNaPangalan || (
                    <span className="text-amber-700/50 not-italic text-sm">
                      [Blanko]
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Subtopic 1: Larawan ng Halaman */}
            <div className="space-y-2 flex-1 flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-emerald-700" />
                  1. Larawan ng Halaman
                </span>
              </span>

              <div className="relative flex-1 min-h-[220px] rounded-2xl border-2 border-dashed border-emerald-900/20 bg-white/60 overflow-hidden flex items-center justify-center group shadow-inner">
                {plant.larawanUrl ? (
                  <img
                    src={plant.larawanUrl}
                    alt={plant.lokalNaPangalan || 'Larawan ng halaman'}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="text-center p-6 space-y-2">
                    <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                    <p className="text-xs font-semibold text-emerald-900">
                      Walang nakalagay na larawan
                    </p>
                    {isAdmin && (
                      <button
                        onClick={() => onEditPlant(plant)}
                        className="px-3 py-1.5 bg-emerald-800 text-amber-50 rounded-lg text-xs font-medium hover:bg-emerald-900 transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Magdagdag ng Larawan</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Subtopic 4: Bahagi na Ginagamit */}
            <div className="bg-white/70 p-4 rounded-2xl border border-emerald-900/10 space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 block">
                4. Bahagi na Ginagamit
              </span>
              <p className="text-sm text-emerald-950 leading-relaxed font-medium">
                {plant.bahagiNaGinagamit || (
                  <span className="text-emerald-800/40 italic">
                    (Walang nakalagay)
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* RIGHT PAGE: Method of Use & 3 Precautions */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Subtopic 5: Paraan ng Paggamit */}
            <div className="bg-white/80 p-5 rounded-2xl border border-emerald-900/10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-700" />
                5. Paraan ng Paggamit
              </span>
              <div className="p-3.5 bg-amber-50/50 rounded-xl border border-amber-900/10 min-h-[100px]">
                {plant.paraanNgPagamit ? (
                  <p className="text-sm text-emerald-950 leading-relaxed whitespace-pre-line">
                    {plant.paraanNgPagamit}
                  </p>
                ) : (
                  <p className="text-xs text-emerald-800/40 italic">
                    (Walang nakalagay na paraan ng paggamit)
                  </p>
                )}
              </div>
            </div>

            {/* Subtopic 6: Tatlong mga Pag-iingat */}
            <div className="bg-white/80 p-5 rounded-2xl border border-emerald-900/10 space-y-3 flex-1">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                6. Tatlong mga Pag-iingat
              </span>

              <div className="space-y-2.5">
                {[0, 1, 2].map((idx) => {
                  const item = plant.mgaPagiingat?.[idx];
                  return (
                    <div
                      key={idx}
                      className="p-3 bg-amber-50/60 rounded-xl border border-emerald-900/10 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-200 text-emerald-900 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-emerald-950 leading-relaxed flex-1">
                        {item && item.trim() ? (
                          item
                        ) : (
                          <span className="text-emerald-800/40 italic">
                            [Pag-iingat #{idx + 1} - blanko]
                          </span>
                        )}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Page Footer Action Buttons */}
            {isAdmin && (
              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => onEditPlant(plant)}
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-amber-50 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Baguhin ang Impormasyon ng Halaman na ito</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page Footer Navigation Ribbon */}
        <div className="px-6 py-4 bg-emerald-950 text-amber-100 flex items-center justify-between border-t border-emerald-800">
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-30 disabled:pointer-events-none transition text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Nakaharang Pahina</span>
          </button>

          <span className="font-serif italic text-xs text-amber-300/80">
            {plant.lokalNaPangalan || `Halaman ${plant.id}`}
          </span>

          <button
            onClick={onNext}
            disabled={currentIndex === totalPlants - 1}
            className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 disabled:opacity-30 disabled:pointer-events-none transition text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <span>Susunod na Pahina</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
