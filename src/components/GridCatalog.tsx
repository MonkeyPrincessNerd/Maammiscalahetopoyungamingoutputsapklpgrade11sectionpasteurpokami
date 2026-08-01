import React from 'react';
import { PlantData } from '../types';
import {
  Edit3,
  BookOpen,
  Leaf,
  PlusCircle,
  RotateCcw,
  Trash2,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface GridCatalogProps {
  plants: PlantData[];
  searchQuery: string;
  onSelectPlant: (index: number) => void;
  onEditPlant: (plant: PlantData) => void;
  onToggleBookmark: (plantId: number) => void;
  onClearPlant: (plantId: number) => void;
  onResetPlant: (plantId: number) => void;
  isAdmin?: boolean;
}

export const GridCatalog: React.FC<GridCatalogProps> = ({
  plants,
  searchQuery,
  onSelectPlant,
  onEditPlant,
  onToggleBookmark,
  onClearPlant,
  onResetPlant,
  isAdmin = false,
}) => {
  const filteredPlants = plants.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.lokalNaPangalan.toLowerCase().includes(q) ||
      p.siyentipikoNaPangalan.toLowerCase().includes(q) ||
      p.bahagiNaGinagamit.toLowerCase().includes(q) ||
      p.paraanNgPagamit.toLowerCase().includes(q)
    );
  });

  return (
    <div className="w-full max-w-7xl mx-auto my-6 px-4 font-sans space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-amber-50/90 p-6 rounded-2xl border border-emerald-900/10 shadow-sm">
        <div>
          <h2 className="font-serif font-extrabold text-2xl text-emerald-900">
            Katalogo ng 10 Halamang Gamot
          </h2>
          <p className="text-xs text-emerald-800/80 mt-1">
            Panoorin ang kumpletong talaan ng 10 halaman. Maaari mong baguhin ang pangalan at detalye ng bawat isa.
          </p>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPlants.map((plant) => {
          const originalIndex = plants.findIndex((p) => p.id === plant.id);

          return (
            <div
              key={plant.id}
              className="group bg-amber-50/90 rounded-2xl border-2 border-emerald-900/10 hover:border-emerald-700/40 shadow-md hover:shadow-xl transition flex flex-col justify-between overflow-hidden relative"
            >
              {/* Card Header & Badge */}
              <div className="relative aspect-4/3 bg-emerald-100/50 overflow-hidden">
                {plant.larawanUrl ? (
                  <img
                    src={plant.larawanUrl}
                    alt={plant.lokalNaPangalan || 'Plant'}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-emerald-800/40">
                    <Leaf className="w-10 h-10 mb-1" />
                    <span className="text-xs font-semibold">Walang Larawan</span>
                  </div>
                )}

                {/* ID Badge */}
                <div className="absolute top-3 left-3 bg-emerald-950 text-amber-100 font-serif font-bold text-xs px-2.5 py-1 rounded-lg shadow-md border border-amber-400/30">
                  #{plant.id}
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={() => onToggleBookmark(plant.id)}
                  className="absolute top-3 right-3 p-2 rounded-xl bg-amber-50/90 hover:bg-amber-100 text-emerald-900 shadow-md border border-emerald-900/10 transition cursor-pointer"
                  title="Bookmark"
                >
                  {plant.isBookmarked ? (
                    <BookmarkCheck className="w-4 h-4 text-amber-600 fill-amber-500" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-lg text-emerald-950 line-clamp-1">
                    {plant.lokalNaPangalan || (
                      <span className="text-amber-800/60 italic font-normal">(Walang Pangalan)</span>
                    )}
                  </h3>
                  <p className="text-xs text-emerald-800/80 italic line-clamp-1">
                    {plant.siyentipikoNaPangalan || 'Siyentipikong Pangalan'}
                  </p>
                </div>

                <div className="space-y-1 text-xs text-emerald-900">
                  <p className="line-clamp-2">
                    <span className="font-bold">Bahagi: </span>
                    {plant.bahagiNaGinagamit || '(Blanko)'}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-emerald-900/10 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectPlant(originalIndex)}
                    className="flex-1 py-2 bg-emerald-800 hover:bg-emerald-900 text-amber-50 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition shadow-xs cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Basahin</span>
                  </button>

                  {isAdmin && (
                    <button
                      onClick={() => onEditPlant(plant)}
                      className="p-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-xl border border-emerald-900/10 transition cursor-pointer"
                      title="I-edit ang pangalan at subtopics"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
