import React, { useState } from 'react';
import { BOTANICAL_PRESETS } from '../data/defaultPlants';
import { Upload, Link as LinkIcon, Image as ImageIcon, X, Check } from 'lucide-react';

interface BotanicalPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUrl: string;
  onSelectImage: (url: string) => void;
}

export const BotanicalPickerModal: React.FC<BotanicalPickerModalProps> = ({
  isOpen,
  onClose,
  currentUrl,
  onSelectImage,
}) => {
  const [customUrl, setCustomUrl] = useState('');
  const [activeTab, setActiveTab] = useState<'presets' | 'url' | 'upload'>('presets');

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onSelectImage(reader.result);
          onClose();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleApplyUrl = () => {
    if (customUrl.trim()) {
      onSelectImage(customUrl.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-amber-50/95 border-2 border-emerald-800/20 shadow-2xl overflow-hidden text-emerald-950 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-emerald-900 text-amber-50">
          <div className="flex items-center gap-2 font-serif text-lg font-bold">
            <ImageIcon className="w-5 h-5 text-emerald-300" />
            <span>Pumili ng Larawan ng Halaman</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-800 transition text-amber-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-emerald-900/10 bg-emerald-100/40">
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex-1 py-3 text-sm font-semibold transition border-b-2 ${
              activeTab === 'presets'
                ? 'border-emerald-700 text-emerald-900 bg-emerald-50/80'
                : 'border-transparent text-emerald-700/70 hover:text-emerald-900'
            }`}
          >
            Mga Handa nang Larawan
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-3 text-sm font-semibold transition border-b-2 ${
              activeTab === 'url'
                ? 'border-emerald-700 text-emerald-900 bg-emerald-50/80'
                : 'border-transparent text-emerald-700/70 hover:text-emerald-900'
            }`}
          >
            Image URL Link
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 text-sm font-semibold transition border-b-2 ${
              activeTab === 'upload'
                ? 'border-emerald-700 text-emerald-900 bg-emerald-50/80'
                : 'border-transparent text-emerald-700/70 hover:text-emerald-900'
            }`}
          >
            I-upload mula sa Device
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6">
          {activeTab === 'presets' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-80 overflow-y-auto p-1">
              {BOTANICAL_PRESETS.map((preset, idx) => {
                const isSelected = currentUrl === preset.url;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectImage(preset.url);
                      onClose();
                    }}
                    className={`group relative rounded-xl overflow-hidden border-2 transition-all aspect-square flex flex-col text-left ${
                      isSelected
                        ? 'border-emerald-600 ring-2 ring-emerald-500/50 scale-95'
                        : 'border-emerald-900/10 hover:border-emerald-600/50 hover:shadow-md'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2">
                      <span className="text-xs font-medium text-amber-100 line-clamp-1">
                        {preset.name}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-emerald-600 text-white rounded-full p-1 shadow">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-4 py-4">
              <label className="block text-sm font-semibold text-emerald-900">
                Ipasok ang Web Image URL (.png, .jpg, .webp):
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-700/50" />
                  <input
                    type="url"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="https://example.com/halaman.jpg"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-emerald-900/20 bg-white text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden text-sm"
                  />
                </div>
                <button
                  onClick={handleApplyUrl}
                  disabled={!customUrl.trim()}
                  className="px-5 py-2.5 bg-emerald-800 text-amber-50 rounded-xl font-medium hover:bg-emerald-900 disabled:opacity-50 transition text-sm"
                >
                  Gamitin
                </button>
              </div>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="py-6 border-2 border-dashed border-emerald-900/20 rounded-2xl bg-emerald-50/50 text-center flex flex-col items-center justify-center gap-3">
              <div className="p-3 bg-emerald-100 text-emerald-800 rounded-full">
                <Upload className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-emerald-900">
                  I-click para pumili ng larawan mula sa iyong gallery o computer
                </p>
                <p className="text-xs text-emerald-700/70 mt-1">
                  Sumusuporta sa PNG, JPG, WEBP hanggang 5MB
                </p>
              </div>
              <label className="mt-2 px-5 py-2.5 bg-emerald-800 text-amber-50 rounded-xl font-medium cursor-pointer hover:bg-emerald-900 transition text-sm shadow-sm">
                Mag-browse ng File
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
