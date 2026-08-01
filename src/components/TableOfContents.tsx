import React from 'react';
import { PlantData } from '../types';
import { Leaf, ChevronRight, Edit3, CheckCircle2, AlertCircle, BookOpen } from 'lucide-react';

interface TableOfContentsProps {
  plants: PlantData[];
  onSelectPlant: (index: number) => void;
  onEditPlant: (plant: PlantData) => void;
  isAdmin?: boolean;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  plants,
  onSelectPlant,
  onEditPlant,
  isAdmin = false,
}) => {
  // Helper to check completion of the 6 required subtopics
  const getSubtopicCount = (p: PlantData) => {
    let count = 0;
    if (p.larawanUrl?.trim()) count++;
    if (p.lokalNaPangalan?.trim()) count++;
    if (p.siyentipikoNaPangalan?.trim()) count++;
    if (p.bahagiNaGinagamit?.trim()) count++;
    if (p.paraanNgPagamit?.trim()) count++;
    if (p.mgaPagiingat?.some((item) => item.trim().length > 0)) count++;
    return count;
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 bg-amber-50 rounded-3xl p-6 sm:p-10 text-emerald-950 shadow-xl border-2 border-emerald-900/10 font-sans relative overflow-hidden">
      {/* Decorative Title Header */}
      <div className="text-center space-y-2 mb-8 border-b border-emerald-900/10 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-3 h-3" />
          <span>Talaan ng Nilalaman</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-emerald-900 tracking-tight">
          Direktoryo ng 10 Halamang Gamot
        </h2>
        <p className="text-xs sm:text-sm text-emerald-800/80">
          I-click ang alinman sa mga halaman sa ibaba upang buksan ang pahina nito.
        </p>
      </div>

      {/* Grid of 10 Plants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {plants.map((plant, index) => {
          const completedCount = getSubtopicCount(plant);
          const isFullyFilled = completedCount === 6;

          return (
            <div
              key={plant.id}
              className="group relative bg-white/90 rounded-2xl p-3.5 border border-emerald-900/10 hover:border-emerald-600 hover:shadow-md transition flex items-center justify-between gap-3"
            >
              <button
                onClick={() => onSelectPlant(index)}
                className="flex items-center gap-3 flex-1 text-left cursor-pointer"
              >
                {/* Number Badge */}
                <span className="w-8 h-8 rounded-xl bg-emerald-900 text-amber-100 font-serif font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                  {plant.id}
                </span>

                {/* Plant Thumbnail */}
                <div className="w-12 h-12 rounded-lg bg-emerald-100 border border-emerald-900/10 overflow-hidden shrink-0 flex items-center justify-center">
                  {plant.larawanUrl ? (
                    <img
                      src={plant.larawanUrl}
                      alt={plant.lokalNaPangalan || 'Plant'}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <Leaf className="w-5 h-5 text-emerald-600/40" />
                  )}
                </div>

                {/* Names */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif font-bold text-sm text-emerald-950 truncate group-hover:text-emerald-700 transition">
                    {plant.lokalNaPangalan || (
                      <span className="text-amber-800 italic">(Walang Pangalan)</span>
                    )}
                  </h3>
                  <p className="text-xs text-emerald-800/70 italic truncate">
                    {plant.siyentipikoNaPangalan || 'Siyentipikong Pangalan'}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-[10px] text-emerald-700 font-medium">
                    {isFullyFilled ? (
                      <span className="text-emerald-700 flex items-center gap-0.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Kumpleto (6/6)</span>
                      </span>
                    ) : (
                      <span className="text-amber-700 flex items-center gap-0.5">
                        <AlertCircle className="w-3 h-3 text-amber-600" />
                        <span>{completedCount}/6 Naipasa</span>
                      </span>
                    )}
                  </div>
                </div>
              </button>

              {/* Action Buttons */}
              <div className="flex items-center gap-1">
                {isAdmin && (
                  <button
                    onClick={() => onEditPlant(plant)}
                    className="p-2 rounded-lg hover:bg-emerald-100 text-emerald-800 transition cursor-pointer"
                    title="Baguhin ang impormasyon"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={() => onSelectPlant(index)}
                  className="p-2 rounded-lg hover:bg-emerald-800 hover:text-amber-50 text-emerald-800 transition cursor-pointer"
                  title="Pumunta sa pahina"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
