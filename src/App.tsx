import React, { useState, useEffect } from 'react';
import { PlantData, ViewMode, BookletSettings } from './types';
import { DEFAULT_PLANTS } from './data/defaultPlants';
import { Navbar } from './components/Navbar';
import { BookletCover } from './components/BookletCover';
import { TableOfContents } from './components/TableOfContents';
import { PlantPage } from './components/PlantPage';
import { GridCatalog } from './components/GridCatalog';
import { PrintBooklet } from './components/PrintBooklet';
import { PlantEditModal } from './components/PlantEditModal';
import { SettingsModal } from './components/SettingsModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, ChevronLeft, ChevronRight, BookOpen, Layers } from 'lucide-react';

const STORAGE_KEY_ADMIN_PIN = 'halaman_gamot_admin_pin_v1';

const DEFAULT_SETTINGS: BookletSettings = {
  bookTitle: 'Sampung Medisinal na mga Halaman.',
  bookSubtitle: 'Isang lista ng mga medisinal na halaman na mkikita sa lokal na lugar, ipinasa kay Mrs. Rey-An Dedales Miscala, para sa PKLP',
  ownerName: 'TomPaul',
  pangwakasText: 'Ang website na ito ay nagsisilbi bilang karagdagang impormasyon tungkol sa aming digital booklet. Salamat sa pagbisita at bagbasa sa website na ito. Made with love, Thomas and Paul..',
  themeColor: 'emerald',
  soundEnabled: true,
};

export default function App() {
  const [plants, setPlants] = useState<PlantData[]>(DEFAULT_PLANTS);
  const [settings, setSettings] = useState<BookletSettings>(DEFAULT_SETTINGS);

  // Admin Mode State
  const [adminPin, setAdminPin] = useState<string>(() => {
    return sessionStorage.getItem(STORAGE_KEY_ADMIN_PIN) || '';
  });
  const [isAdmin, setIsAdmin] = useState<boolean>(!!adminPin);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);

  // Navigation State
  // 0: Front Cover
  // 1: Table of Contents
  // 2..11: Plant 1..10
  // 12: Back Cover
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('read');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(settings.soundEnabled);

  // Modal States
  const [editingPlant, setEditingPlant] = useState<PlantData | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Load plants and settings from Backend on mount & restore local browser backups if present
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const localSavedPlants = localStorage.getItem('halaman_gamot_plants_v1');
        const localSavedSettings = localStorage.getItem('halaman_gamot_settings_v1');

        let clientPlants: PlantData[] | null = null;
        let clientSettings: BookletSettings | null = null;

        if (localSavedPlants) {
          try { clientPlants = JSON.parse(localSavedPlants); } catch (e) {}
        }
        if (localSavedSettings) {
          try { clientSettings = JSON.parse(localSavedSettings); } catch (e) {}
        }

        // If local storage has saved content, sync it to backend if available
        if (clientPlants || clientSettings) {
          try {
            const syncRes = await fetch('/api/sync-restore', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ clientPlants, clientSettings }),
            }).catch(() => null);

            if (syncRes && syncRes.ok && syncRes.headers.get('content-type')?.includes('application/json')) {
              const syncJson = await syncRes.json();
              if (syncJson.success && syncJson.data) {
                setPlants(syncJson.data.plants);
                setSettings(syncJson.data.settings);
                setSoundEnabled(syncJson.data.settings.soundEnabled ?? true);
                return;
              }
            }
          } catch (e) {
            console.error('Failed sync restore:', e);
          }
        }

        const [plantsRes, settingsRes] = await Promise.all([
          fetch('/api/plants').catch(() => null),
          fetch('/api/settings').catch(() => null),
        ]);

        if (plantsRes && plantsRes.ok && plantsRes.headers.get('content-type')?.includes('application/json')) {
          const plantsJson = await plantsRes.json();
          if (plantsJson.success && Array.isArray(plantsJson.data)) {
            setPlants(plantsJson.data);
          }
        }

        if (settingsRes && settingsRes.ok && settingsRes.headers.get('content-type')?.includes('application/json')) {
          const settingsJson = await settingsRes.json();
          if (settingsJson.success && settingsJson.data) {
            setSettings(settingsJson.data);
            setSoundEnabled(settingsJson.data.soundEnabled ?? true);
          }
        }
      } catch (err) {
        console.error('Error fetching backend data:', err);
      }
    };

    fetchBackendData();
  }, []);

  // Sync to localStorage as continuous backup whenever plants or settings change
  useEffect(() => {
    try {
      localStorage.setItem('halaman_gamot_plants_v1', JSON.stringify(plants));
    } catch (e) {}
  }, [plants]);

  useEffect(() => {
    try {
      localStorage.setItem('halaman_gamot_settings_v1', JSON.stringify(settings));
    } catch (e) {}
  }, [settings]);

  // Admin Login Handler
  const handleAdminLoginSuccess = (pin: string) => {
    setAdminPin(pin);
    setIsAdmin(true);
    sessionStorage.setItem(STORAGE_KEY_ADMIN_PIN, pin);
  };

  const handleAdminLogout = () => {
    setAdminPin('');
    setIsAdmin(false);
    sessionStorage.removeItem(STORAGE_KEY_ADMIN_PIN);
    setEditingPlant(null);
    setIsSettingsOpen(false);
  };

  // Play synthetic page-turn sound using Web Audio API
  const playPageTurnSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // AudioContext might be blocked until user interacts
    }
  };

  const handleNextPage = () => {
    if (pageIndex < 12) {
      playPageTurnSound();
      setPageIndex((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      playPageTurnSound();
      setPageIndex((prev) => prev - 1);
    }
  };

  const handleJumpToPlant = (plantIndex: number) => {
    playPageTurnSound();
    setPageIndex(plantIndex + 2); // Plant 0 is pageIndex 2
    setViewMode('read');
  };

  // Plant update logic via Backend API & LocalStorage
  const handleSavePlant = async (updated: PlantData) => {
    if (!isAdmin || !adminPin) {
      alert('Mag-login muna gamit ang PIN.');
      return;
    }

    // Update React state immediately so the app updates on static/offline sites
    setPlants((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );

    try {
      const res = await fetch(`/api/admin/plants/${updated.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPin,
        },
        body: JSON.stringify({ plant: updated }),
      }).catch(() => null);

      if (res && res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const json = await res.json();
        if (json.success && json.data) {
          setPlants((prev) =>
            prev.map((p) => (p.id === updated.id ? json.data : p))
          );
        }
      }
    } catch (err) {
      console.warn('Backend update skipped (saved locally):', err);
    }
  };

  const handleResetPlantToDefault = async (plantId: number) => {
    const defaultItem = DEFAULT_PLANTS.find((p) => p.id === plantId);
    if (defaultItem) {
      await handleSavePlant(defaultItem);
    }
  };

  const handleClearPlantToBlank = async (plantId: number) => {
    const blankPlant: PlantData = {
      id: plantId,
      lokalNaPangalan: '',
      siyentipikoNaPangalan: '',
      larawanUrl: '',
      bahagiNaGinagamit: '',
      paraanNgPagamit: '',
      mgaPagiingat: ['', '', ''],
    };
    await handleSavePlant(blankPlant);
  };

  const handleResetAllPlants = async () => {
    if (!isAdmin || !adminPin) {
      alert('Mag-login muna gamit ang PIN.');
      return;
    }

    setPlants(DEFAULT_PLANTS);
    setSettings(DEFAULT_SETTINGS);
    localStorage.removeItem('halaman_gamot_plants_v1');
    localStorage.removeItem('halaman_gamot_settings_v1');

    try {
      await fetch('/api/admin/reset-all', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPin,
        },
      }).catch(() => null);
    } catch (err) {
      console.warn('Backend reset skipped:', err);
    }

    alert('Na-reset na ang lahat ng pamagat, setting, at halamang gamot sa orihinal na default!');
  };

  const handleSaveSettings = async (newSettings: BookletSettings) => {
    if (!isAdmin || !adminPin) {
      alert('Mag-login muna gamit ang PIN.');
      return;
    }

    setSettings(newSettings);
    setSoundEnabled(newSettings.soundEnabled ?? true);

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPin,
        },
        body: JSON.stringify({ settings: newSettings }),
      }).catch(() => null);

      if (res && res.ok && res.headers.get('content-type')?.includes('application/json')) {
        const json = await res.json();
        if (json.success && json.data) {
          setSettings(json.data);
        }
      }
    } catch (err) {
      console.warn('Backend settings update skipped (saved locally):', err);
    }
  };

  const handleToggleBookmark = (plantId: number) => {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === plantId ? { ...p, isBookmarked: !p.isBookmarked } : p
      )
    );
  };

  // Keyboard Navigation (Left / Right Arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (editingPlant || isSettingsOpen || isAdminLoginOpen) return;
      if (e.key === 'ArrowRight') {
        handleNextPage();
      } else if (e.key === 'ArrowLeft') {
        handlePrevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pageIndex, editingPlant, isSettingsOpen, isAdminLoginOpen, soundEnabled]);

  return (
    <div className="min-h-screen bg-[#1c2e26] text-amber-50 font-sans selection:bg-amber-400 selection:text-emerald-950 flex flex-col relative overflow-x-hidden">
      {/* Background Wood Desk / Parchment Overlay Texture */}
      <div className="fixed inset-0 bg-[radial-gradient(#2d4a3e_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      {/* Top Navbar */}
      <Navbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onResetAll={handleResetAllPlants}
        soundEnabled={soundEnabled}
        setSoundEnabled={(val) => {
          setSoundEnabled(val);
          setSettings((prev) => ({ ...prev, soundEnabled: val }));
        }}
        isAdmin={isAdmin}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Read-Only Notice Bar for Public Visitors */}
      {!isAdmin && (
        <div className="bg-emerald-900/90 text-amber-200 text-xs py-1.5 px-4 text-center border-b border-emerald-800/60 font-sans flex items-center justify-center gap-2">
          <span>Read Only.</span>
          <button
            onClick={() => setIsAdminLoginOpen(true)}
            className="underline font-bold text-amber-300 hover:text-white cursor-pointer"
          >
            Admin Login
          </button>
        </div>
      )}

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center relative z-10">
        {/* VIEW MODE 1: READ / DIGITAL BOOKLET VIEW */}
        {viewMode === 'read' && (
          <div className="w-full flex flex-col items-center justify-center">
            {/* Page Jump Breadcrumb Ribbon */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2 text-xs font-sans">
              <button
                onClick={() => {
                  playPageTurnSound();
                  setPageIndex(0);
                }}
                className={`px-3 py-1 rounded-full border transition cursor-pointer ${
                  pageIndex === 0
                    ? 'bg-amber-400 text-emerald-950 font-bold border-amber-400'
                    : 'bg-emerald-900/60 text-emerald-200 border-emerald-800 hover:bg-emerald-800'
                }`}
              >
                Pabalat (Cover)
              </button>

              <button
                onClick={() => {
                  playPageTurnSound();
                  setPageIndex(1);
                }}
                className={`px-3 py-1 rounded-full border transition cursor-pointer ${
                  pageIndex === 1
                    ? 'bg-amber-400 text-emerald-950 font-bold border-amber-400'
                    : 'bg-emerald-900/60 text-emerald-200 border-emerald-800 hover:bg-emerald-800'
                }`}
              >
                Talaan ng Nilalaman
              </button>

              {plants.map((p, idx) => {
                const targetPageIndex = idx + 2;
                const isCurrent = pageIndex === targetPageIndex;

                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      playPageTurnSound();
                      setPageIndex(targetPageIndex);
                    }}
                    className={`w-7 h-7 rounded-full text-xs font-bold font-serif flex items-center justify-center border transition cursor-pointer ${
                      isCurrent
                        ? 'bg-amber-400 text-emerald-950 border-amber-400 scale-110 shadow-md'
                        : 'bg-emerald-900/60 text-emerald-200 border-emerald-800 hover:bg-emerald-800'
                    }`}
                    title={p.lokalNaPangalan || `Halaman #${p.id}`}
                  >
                    {p.id}
                  </button>
                );
              })}

              <button
                onClick={() => {
                  playPageTurnSound();
                  setPageIndex(12);
                }}
                className={`px-3 py-1 rounded-full border transition cursor-pointer ${
                  pageIndex === 12
                    ? 'bg-amber-400 text-emerald-950 font-bold border-amber-400'
                    : 'bg-emerald-900/60 text-emerald-200 border-emerald-800 hover:bg-emerald-800'
                }`}
              >
                Pangwakas
              </button>
            </div>

            {/* Booklet Page Display with Animated Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={pageIndex}
                initial={{ opacity: 0, x: 20, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -20, rotateY: 10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-full"
              >
                {pageIndex === 0 && (
                  <BookletCover
                    settings={settings}
                    onOpenBooklet={() => {
                      playPageTurnSound();
                      setPageIndex(1);
                    }}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    totalPlants={plants.length}
                    isAdmin={isAdmin}
                  />
                )}

                {pageIndex === 1 && (
                  <TableOfContents
                    plants={plants}
                    onSelectPlant={(idx) => handleJumpToPlant(idx)}
                    onEditPlant={(plant) => setEditingPlant(plant)}
                    isAdmin={isAdmin}
                  />
                )}

                {pageIndex >= 2 && pageIndex <= 11 && (
                  <PlantPage
                    plant={plants[pageIndex - 2]}
                    currentIndex={pageIndex - 2}
                    totalPlants={plants.length}
                    onPrev={handlePrevPage}
                    onNext={handleNextPage}
                    onGoToToc={() => setPageIndex(1)}
                    onEditPlant={(plant) => setEditingPlant(plant)}
                    onToggleBookmark={handleToggleBookmark}
                    isAdmin={isAdmin}
                  />
                )}

                {pageIndex === 12 && (
                  <BookletCover
                    settings={settings}
                    onOpenBooklet={() => {
                      playPageTurnSound();
                      setPageIndex(0);
                    }}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    isBackCover={true}
                    totalPlants={plants.length}
                    isAdmin={isAdmin}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* VIEW MODE 2: GRID CATALOG VIEW */}
        {viewMode === 'grid' && (
          <GridCatalog
            plants={plants}
            searchQuery={searchQuery}
            onSelectPlant={(idx) => handleJumpToPlant(idx)}
            onEditPlant={(plant) => setEditingPlant(plant)}
            onToggleBookmark={handleToggleBookmark}
            onClearPlant={handleClearPlantToBlank}
            onResetPlant={handleResetPlantToDefault}
            isAdmin={isAdmin}
          />
        )}

        {/* VIEW MODE 3: PRINT VIEW */}
        {viewMode === 'print' && (
          <PrintBooklet
            plants={plants}
            settings={settings}
            onBackToRead={() => setViewMode('read')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 border-t border-emerald-900/60 bg-emerald-950/80 text-emerald-400 text-xs text-center font-sans space-y-1">
        <p className="font-semibold text-emerald-300">
          {settings.bookTitle} &bull; Interaktibong Libreto ng Halaman Gamot
        </p>
        <p className="text-emerald-500/80">
          Gabay sa 10 Pangunahing Halamang Gamot sa Pilipinas
        </p>
      </footer>

      {/* Edit Plant Modal */}
      {editingPlant && isAdmin && (
        <PlantEditModal
          plant={editingPlant}
          isOpen={!!editingPlant}
          onClose={() => setEditingPlant(null)}
          onSave={handleSavePlant}
          onResetToDefault={handleResetPlantToDefault}
          adminPin={adminPin}
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && isAdmin && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          settings={settings}
          onSaveSettings={handleSaveSettings}
          onResetAllPlants={handleResetAllPlants}
          onClearAllPlants={() => {}}
          onLogout={handleAdminLogout}
        />
      )}

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />
    </div>
  );
}
