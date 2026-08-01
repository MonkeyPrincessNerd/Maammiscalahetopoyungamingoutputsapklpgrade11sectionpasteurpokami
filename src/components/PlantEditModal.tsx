import React, { useState } from 'react';
import { PlantData } from '../types';
import { BotanicalPickerModal } from './BotanicalPickerModal';
import {
  X,
  Trash2,
  RotateCcw,
  Save,
  Image as ImageIcon,
  Leaf
} from 'lucide-react';

interface PlantEditModalProps {
  plant: PlantData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedPlant: PlantData) => void;
  onResetToDefault: (plantId: number) => void;
  adminPin: string;
}

export const PlantEditModal: React.FC<PlantEditModalProps> = ({
  plant,
  isOpen,
  onClose,
  onSave,
  onResetToDefault,
  adminPin,
}) => {
  const [formData, setFormData] = useState<PlantData>({ ...plant });
  const [isImagePickerOpen, setIsImagePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleTextChange = (field: keyof PlantData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePrecautionChange = (index: number, value: string) => {
    const updated = [...formData.mgaPagiingat] as [string, string, string];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, mgaPagiingat: updated }));
  };

  const handleClearToBlank = () => {
    setFormData({
      id: plant.id,
      lokalNaPangalan: '',
      siyentipikoNaPangalan: '',
      larawanUrl: '',
      bahagiNaGinagamit: '',
      paraanNgPagamit: '',
      mgaPagiingat: ['', '', ''],
    });
  };

  const handleResetToDefault = () => {
    onResetToDefault(plant.id);
    onClose();
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-3xl my-8 bg-amber-50 rounded-2xl border-2 border-emerald-900/20 shadow-2xl overflow-hidden font-sans text-emerald-950 flex flex-col max-h-[90vh]">
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-emerald-900 text-amber-50 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-800 rounded-lg text-emerald-300">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg leading-tight">
                Baguhin ang Impormasyon (#{plant.id})
              </h2>
              <p className="text-xs text-emerald-200/80">
                I-edit ang mga subtopics para sa halamang gamot na ito
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-emerald-800 transition text-amber-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Toolbar */}
        <div className="px-6 py-3 bg-emerald-100/50 border-b border-emerald-900/10 flex items-center justify-end gap-2 text-xs">
          <button
            onClick={handleClearToBlank}
            className="px-3 py-1.5 bg-amber-200/80 hover:bg-amber-300 text-emerald-900 font-medium rounded-lg flex items-center gap-1.5 border border-amber-300 transition cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 text-amber-800" />
            <span>I-blanko Lahat</span>
          </button>
          <button
            onClick={handleResetToDefault}
            className="px-3 py-1.5 bg-emerald-200/60 hover:bg-emerald-200 text-emerald-900 font-medium rounded-lg flex items-center gap-1.5 border border-emerald-300 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-800" />
            <span>I-reset sa Default</span>
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* 1. Larawan ng Halaman */}
          <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-3">
            <label className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-emerald-900">
              <span className="flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-emerald-700" />
                1. Larawan ng Halaman
              </span>
              <button
                type="button"
                onClick={() => setIsImagePickerOpen(true)}
                className="text-emerald-700 hover:text-emerald-900 text-xs font-semibold underline flex items-center gap-1 cursor-pointer"
              >
                Pumili / I-upload
              </button>
            </label>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-32 h-32 rounded-xl border-2 border-dashed border-emerald-800/20 bg-emerald-50/50 flex items-center justify-center overflow-hidden shrink-0 relative group">
                {formData.larawanUrl ? (
                  <img
                    src={formData.larawanUrl}
                    alt="Plant Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-2 text-emerald-700/50">
                    <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-40" />
                    <span className="text-[10px]">Walang Larawan</span>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-2 w-full">
                <input
                  type="url"
                  value={formData.larawanUrl}
                  onChange={(e) => handleTextChange('larawanUrl', e.target.value)}
                  placeholder="https://halimbawa.com/larawan.jpg"
                  className="w-full px-3 py-2 text-xs rounded-lg border border-emerald-900/20 bg-amber-50/30 text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
                <p className="text-[11px] text-emerald-800/70">
                  Maaari kang maglagay ng URL ng larawan o i-click ang &quot;Pumili / I-upload&quot; para sa iba pang pagpipilian.
                </p>
              </div>
            </div>
          </div>

          {/* 2 & 3. Lokal at Siyentipiko na Pangalan */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
                2. Lokal na Pangalan
              </label>
              <input
                type="text"
                value={formData.lokalNaPangalan}
                onChange={(e) => handleTextChange('lokalNaPangalan', e.target.value)}
                placeholder="hal. Lagundi"
                className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/20 bg-amber-50/20 text-emerald-950 font-serif font-bold text-base focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              />
            </div>

            <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
                3. Siyentipiko na Pangalan
              </label>
              <input
                type="text"
                value={formData.siyentipikoNaPangalan}
                onChange={(e) => handleTextChange('siyentipikoNaPangalan', e.target.value)}
                placeholder="hal. Vitex negundo"
                className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/20 bg-amber-50/20 text-emerald-950 italic text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
              />
            </div>
          </div>

          {/* 4. Bahagi na ginagamit */}
          <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              4. Bahagi na Ginagamit
            </label>
            <input
              type="text"
              value={formData.bahagiNaGinagamit}
              onChange={(e) => handleTextChange('bahagiNaGinagamit', e.target.value)}
              placeholder="hal. Mga sariwang dahon, bulaklak, o ugat"
              className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/20 bg-amber-50/20 text-emerald-950 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
            />
          </div>

          {/* 5. Paraan ng paggamit */}
          <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              5. Paraan ng Paggamit
            </label>
            <textarea
              rows={3}
              value={formData.paraanNgPagamit}
              onChange={(e) => handleTextChange('paraanNgPagamit', e.target.value)}
              placeholder="Ilarawan ang paghahanda (hal. Pakuluan sa tubig ng 15 minuto...)"
              className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/20 bg-amber-50/20 text-emerald-950 text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-hidden leading-relaxed"
            />
          </div>

          {/* 6. Tatlong mga pag-iingat */}
          <div className="bg-white/80 p-4 rounded-xl border border-emerald-900/10 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-900">
              6. Tatlong mga Pag-iingat (Precautions)
            </label>

            <div className="space-y-2.5">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-200 text-emerald-900 font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={formData.mgaPagiingat[idx] || ''}
                    onChange={(e) => handlePrecautionChange(idx, e.target.value)}
                    placeholder={`Pag-iingat #${idx + 1}`}
                    className="flex-1 px-3 py-2 rounded-lg border border-emerald-900/20 bg-amber-50/20 text-emerald-950 text-xs focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="px-6 py-4 bg-emerald-100/80 border-t border-emerald-900/10 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-emerald-900/20 text-emerald-900 font-medium hover:bg-emerald-200/50 transition text-sm cursor-pointer"
          >
            Kanselahin
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-emerald-800 text-amber-50 rounded-xl font-bold hover:bg-emerald-900 shadow-md transition flex items-center gap-2 text-sm cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>I-save ang Pagbabago</span>
          </button>
        </div>
      </div>

      {/* Image Picker Modal */}
      <BotanicalPickerModal
        isOpen={isImagePickerOpen}
        onClose={() => setIsImagePickerOpen(false)}
        currentUrl={formData.larawanUrl}
        onSelectImage={(url) => setFormData((prev) => ({ ...prev, larawanUrl: url }))}
      />
    </div>
  );
};
