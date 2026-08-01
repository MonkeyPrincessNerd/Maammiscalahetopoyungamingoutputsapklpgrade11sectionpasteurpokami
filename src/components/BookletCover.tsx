import React from 'react';
import { BookletSettings } from '../types';
import { Leaf, BookOpen, Feather, ShieldCheck } from 'lucide-react';

interface BookletCoverProps {
  settings: BookletSettings;
  onOpenBooklet: () => void;
  onOpenSettings: () => void;
  isBackCover?: boolean;
  totalPlants: number;
  isAdmin?: boolean;
}

export const BookletCover: React.FC<BookletCoverProps> = ({
  settings,
  onOpenBooklet,
  onOpenSettings,
  isBackCover = false,
  totalPlants,
  isAdmin = false,
}) => {
  if (isBackCover) {
    return (
      <div className="w-full max-w-3xl mx-auto my-6 bg-emerald-950 rounded-3xl p-8 sm:p-12 text-amber-100 shadow-2xl border-4 border-amber-600/40 relative overflow-hidden font-serif">
        {/* Decorative corner leaves */}
        <div className="absolute top-4 left-4 text-emerald-800/40">
          <Leaf className="w-16 h-16 transform -rotate-45" />
        </div>
        <div className="absolute bottom-4 right-4 text-emerald-800/40">
          <Leaf className="w-16 h-16 transform rotate-135" />
        </div>

        <div className="relative z-10 text-center space-y-6 max-w-lg mx-auto">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-900 border-2 border-amber-400/50 flex items-center justify-center text-amber-300 shadow-inner">
            <ShieldCheck className="w-10 h-10" />
          </div>

          <h2 className="text-2xl font-bold tracking-widest text-amber-200 uppercase">
            Pangwakas na Paalala
          </h2>

          <p className="text-sm text-emerald-200/90 leading-relaxed font-sans whitespace-pre-line">
            {settings.pangwakasText ||
              'Ang mga impormasyong nakatala sa digital libreto na ito ay gabay para sa tradisyunal na paggamit ng halaman gamot sa Pilipinas. Para sa mga malalalang karamdaman, laging sumangguni sa lisensyadong doktor o health worker.'}
          </p>

          <div className="pt-4 border-t border-emerald-800/80 flex flex-col items-center gap-2 text-xs font-sans text-emerald-300/80">
            <p className="font-bold text-amber-300">{settings.bookTitle}</p>
            <p>{settings.ownerName ? `Inihanda ni: ${settings.ownerName}` : 'Digital Herbal Booklet Edition'}</p>
          </div>

          <button
            onClick={onOpenBooklet}
            className="mt-6 px-8 py-3 bg-amber-400 text-emerald-950 font-bold rounded-full hover:bg-amber-300 shadow-lg transition transform hover:-translate-y-0.5 cursor-pointer text-sm font-sans flex items-center justify-center gap-2 mx-auto"
          >
            <BookOpen className="w-4 h-4" />
            <span>Bumalik sa Simula</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto my-6 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 rounded-3xl p-8 sm:p-14 text-amber-100 shadow-2xl border-8 border-amber-600/30 relative overflow-hidden font-serif">
      {/* Background Ornaments */}
      <div className="absolute inset-4 border-2 border-amber-400/20 rounded-2xl pointer-events-none" />
      <div className="absolute inset-6 border border-amber-400/10 rounded-xl pointer-events-none" />

      {/* Decorative Vines / Corner Flourishes */}
      <div className="absolute top-8 left-8 text-amber-400/30">
        <Leaf className="w-12 h-12 -rotate-45" />
      </div>
      <div className="absolute top-8 right-8 text-amber-400/30">
        <Leaf className="w-12 h-12 rotate-45" />
      </div>
      <div className="absolute bottom-8 left-8 text-amber-400/30">
        <Leaf className="w-12 h-12 -rotate-135" />
      </div>
      <div className="absolute bottom-8 right-8 text-amber-400/30">
        <Leaf className="w-12 h-12 rotate-135" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center space-y-8 my-4">
        {/* Header Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/80 border border-amber-400/30 text-amber-300 text-xs font-sans tracking-widest uppercase">
          <Leaf className="w-3.5 h-3.5" />
          <span>Interaktibong Libreto</span>
        </div>

        {/* Central Botanical Emblem */}
        <div className="relative group">
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-emerald-800 to-teal-700 border-4 border-amber-400/60 p-1 shadow-2xl flex items-center justify-center text-amber-200">
            <div className="w-full h-full rounded-full border border-amber-400/30 flex items-center justify-center bg-emerald-950/40">
              <Leaf className="w-14 h-14 text-amber-300 transform -rotate-12" />
            </div>
          </div>
          <div className="absolute -bottom-2 inset-x-0 flex justify-center">
            <span className="bg-amber-500 text-emerald-950 font-sans font-extrabold text-[10px] px-3 py-0.5 rounded-full uppercase tracking-widest shadow-md">
              {totalPlants} Halaman Gamot
            </span>
          </div>
        </div>

        {/* Main Title */}
        <div className="space-y-3 max-w-xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-amber-100 uppercase leading-tight drop-shadow-md">
            {settings.bookTitle || 'Libreto ng Halaman Gamot'}
          </h1>
          <p className="text-sm sm:text-base text-emerald-200/90 font-sans leading-relaxed max-w-md mx-auto">
            {settings.bookSubtitle || 'Isang Gabay sa 10 Pangunahing Halamang Gamot sa Pilipinas'}
          </p>
        </div>

        {/* Author / Owner Tag */}
        <div className="pt-2 border-t border-amber-400/20 w-full max-w-xs font-sans text-xs text-amber-200/80">
          <p className="italic">
            {settings.ownerName ? `Inihanda ni: ${settings.ownerName}` : 'Inihanda para sa Kalusugan at Karunungan'}
          </p>
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center gap-4 font-sans">
          <button
            onClick={onOpenBooklet}
            className="px-8 py-3.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-emerald-950 font-black rounded-full hover:brightness-110 shadow-xl transition transform hover:-translate-y-1 cursor-pointer text-sm sm:text-base flex items-center gap-2.5"
          >
            <BookOpen className="w-5 h-5 text-emerald-950" />
            <span>Buksan ang Libreto</span>
          </button>

          {isAdmin && (
            <button
              onClick={onOpenSettings}
              className="px-5 py-3 bg-emerald-900/80 hover:bg-emerald-800 text-amber-200 rounded-full border border-amber-400/30 transition text-xs font-semibold flex items-center gap-2 cursor-pointer"
            >
              <Feather className="w-4 h-4" />
              <span>Baguhin ang May-Akda / Pamagat</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
