import React, { useState } from 'react';
import { BookletSettings } from '../types';
import { X, Settings, RotateCcw, Trash2, Save, LogOut } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: BookletSettings;
  onSaveSettings: (newSettings: BookletSettings) => void;
  onResetAllPlants: () => void;
  onClearAllPlants: () => void;
  onLogout?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSaveSettings,
  onResetAllPlants,
  onClearAllPlants,
  onLogout,
}) => {
  const [formData, setFormData] = useState<BookletSettings>({ ...settings });

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveSettings(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg bg-amber-50 rounded-2xl border-2 border-emerald-900/20 shadow-2xl overflow-hidden font-sans text-emerald-950">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-amber-50 flex items-center justify-between">
          <div className="flex items-center gap-2 font-serif font-bold text-lg">
            <Settings className="w-5 h-5 text-amber-300" />
            <span>Mga Setting ng Libreto</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-emerald-800 text-amber-200 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              Pamagat ng Libreto
            </label>
            <input
              type="text"
              value={formData.bookTitle}
              onChange={(e) => setFormData((prev) => ({ ...prev, bookTitle: e.target.value }))}
              placeholder="hal. Libreto ng mga Halamang Gamot"
              className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/20 bg-white font-serif font-bold text-sm text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              Sub-pamagat (Subtitle)
            </label>
            <input
              type="text"
              value={formData.bookSubtitle}
              onChange={(e) => setFormData((prev) => ({ ...prev, bookSubtitle: e.target.value }))}
              placeholder="hal. 10 Pangunahing Halamang Gamot sa Pilipinas"
              className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/20 bg-white text-xs text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              Pangalan ng May-akda / Inihanda ni
            </label>
            <input
              type="text"
              value={formData.ownerName}
              onChange={(e) => setFormData((prev) => ({ ...prev, ownerName: e.target.value }))}
              placeholder="Ipasok ang iyong pangalan..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/20 bg-white text-xs text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              Teksto sa Pangwakas (Last Part / Back Cover)
            </label>
            <textarea
              rows={3}
              value={formData.pangwakasText || ''}
              onChange={(e) => setFormData((prev) => ({ ...prev, pangwakasText: e.target.value }))}
              placeholder="Ipasok ang paalala o mensahe sa Pangwakas..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/20 bg-white text-xs text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden resize-y"
            />
          </div>

          {/* Reset / Clear Actions */}
          <div className="pt-4 border-t border-emerald-900/10 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              Mabilisang Aksyon sa Nilalaman
            </label>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Sigurado ka bang gusto mong i-reset ang lahat ng 10 halaman sa DOH default data?')) {
                    onResetAllPlants();
                    onClose();
                  }
                }}
                className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-emerald-300 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset sa Default</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Sigurado ka bang gusto mong i-clear/i-blanko ang lahat ng 10 halaman?')) {
                    onClearAllPlants();
                    onClose();
                  }
                }}
                className="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-900 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-rose-300 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>I-blanko Lahat (10)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-emerald-100/80 border-t border-emerald-900/10 flex items-center justify-between gap-2">
          {onLogout ? (
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-200/70 hover:bg-rose-200 text-rose-900 border border-rose-300 transition flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lumabas sa Edit Mode</span>
            </button>
          ) : <div />}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-emerald-900 hover:bg-emerald-200/50 transition cursor-pointer"
            >
              Kanselahin
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-emerald-800 text-amber-50 rounded-xl text-xs font-bold hover:bg-emerald-900 shadow-md transition flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>I-save Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
