import React from 'react';
import { ViewMode, BookletSettings } from '../types';
import {
  BookOpen,
  LayoutGrid,
  Printer,
  Search,
  Settings,
  Leaf,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface NavbarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  settings: BookletSettings;
  onOpenSettings: () => void;
  onResetAll: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  isAdmin: boolean;
  onOpenAdminLogin: () => void;
  onAdminLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  setViewMode,
  searchQuery,
  setSearchQuery,
  settings,
  onOpenSettings,
  onResetAll,
  soundEnabled,
  setSoundEnabled,
  isAdmin,
  onOpenAdminLogin,
  onAdminLogout,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-emerald-950/95 backdrop-blur-md text-amber-50 border-b border-emerald-800/40 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Booklet Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center text-amber-300 shadow-inner border border-emerald-500/30">
            <Leaf className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif font-bold text-base sm:text-lg tracking-wide text-amber-100 leading-none">
                {settings.bookTitle || 'Libreto ng Halaman Gamot'}
              </h1>
            </div>
            <p className="text-[11px] text-emerald-300/80 font-sans tracking-wide">
              {settings.bookSubtitle || '10 Halamang Gamot sa Pilipinas'}
            </p>
          </div>
        </div>

        {/* Center Search Input */}
        <div className="hidden md:flex items-center flex-1 max-w-xs relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Maghanap ng halaman..."
            className="w-full pl-9 pr-4 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/50 text-xs text-amber-50 placeholder-emerald-400/50 focus:outline-hidden focus:ring-2 focus:ring-amber-400/50"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-300 hover:text-white"
            >
              ×
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* View Modes */}
          <div className="bg-emerald-900/80 p-1 rounded-xl border border-emerald-800/60 flex items-center gap-1">
            <button
              onClick={() => setViewMode('read')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'read'
                  ? 'bg-amber-400 text-emerald-950 font-bold shadow-xs'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
              title="Interactive Digital Booklet View"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Booklet</span>
            </button>

            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-400 text-emerald-950 font-bold shadow-xs'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
              title="Grid Catalog View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Katalogo</span>
            </button>

            <button
              onClick={() => setViewMode('print')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'print'
                  ? 'bg-amber-400 text-emerald-950 font-bold shadow-xs'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
              title="Print / Export View"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">I-print</span>
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/80 text-emerald-200 transition border border-emerald-800/40 cursor-pointer"
            title={soundEnabled ? 'I-off ang Page Turn Sound' : 'I-on ang Page Turn Sound'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-amber-300" />
            ) : (
              <VolumeX className="w-4 h-4 text-emerald-500" />
            )}
          </button>

          {/* Single Settings Button */}
          <button
            onClick={isAdmin ? onOpenSettings : onOpenAdminLogin}
            className="p-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 transition border border-amber-400/40 cursor-pointer"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
