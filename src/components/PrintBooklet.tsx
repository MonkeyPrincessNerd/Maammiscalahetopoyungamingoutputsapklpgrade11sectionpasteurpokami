import React from 'react';
import { PlantData, BookletSettings } from '../types';
import { Printer, Leaf, ShieldAlert } from 'lucide-react';

interface PrintBookletProps {
  plants: PlantData[];
  settings: BookletSettings;
  onBackToRead: () => void;
}

export const PrintBooklet: React.FC<PrintBookletProps> = ({
  plants,
  settings,
  onBackToRead,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4 font-sans space-y-6">
      {/* Non-printable toolbar */}
      <div className="print:hidden bg-emerald-950 text-amber-50 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h2 className="font-serif font-bold text-base text-amber-200">
            Print / PDF Booklet Preview
          </h2>
          <p className="text-xs text-emerald-300/80">
            I-click ang button upang i-print o i-save bilang PDF na dokumento.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onBackToRead}
            className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-xs font-semibold transition cursor-pointer"
          >
            Bumalik sa Booklet
          </button>
          <button
            onClick={handlePrint}
            className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs flex items-center gap-2 shadow-md transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>I-print Ngayon</span>
          </button>
        </div>
      </div>

      {/* Printable Document Container */}
      <div className="bg-white p-8 sm:p-12 text-slate-900 border border-slate-200 shadow-xl rounded-2xl print:shadow-none print:border-none print:p-0 space-y-8">
        {/* Document Header */}
        <div className="border-b-2 border-emerald-900 pb-6 text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-emerald-900">
            <Leaf className="w-6 h-6" />
            <span className="font-serif font-extrabold text-2xl uppercase tracking-wider">
              {settings.bookTitle || 'LIBRETO NG MGA HALAMAN GAMOT'}
            </span>
          </div>
          <p className="text-xs text-slate-600 font-medium">
            {settings.bookSubtitle || '10 Pangunahing Halamang Gamot sa Pilipinas'}
          </p>
          {settings.ownerName && (
            <p className="text-xs italic text-slate-500">Inihanda ni: {settings.ownerName}</p>
          )}
        </div>

        {/* 10 Plants Printable Pages */}
        <div className="space-y-8 divide-y divide-slate-200">
          {plants.map((plant) => (
            <div key={plant.id} className="pt-6 space-y-4 break-inside-avoid">
              <div className="flex items-start justify-between border-b border-slate-300 pb-2">
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
                    Halaman #{plant.id}
                  </span>
                  <h3 className="font-serif font-bold text-xl text-emerald-950">
                    {plant.lokalNaPangalan || '(Walang Pangalan)'}
                  </h3>
                  <p className="text-xs italic text-slate-600">
                    {plant.siyentipikoNaPangalan || 'Siyentipikong Pangalan'}
                  </p>
                </div>

                {plant.larawanUrl && (
                  <img
                    src={plant.larawanUrl}
                    alt={plant.lokalNaPangalan}
                    className="w-20 h-20 object-cover rounded-lg border border-slate-200"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-2">
                  <div>
                    <span className="font-bold text-slate-900 uppercase text-[10px] block text-emerald-800">
                      Bahagi na Ginagamit:
                    </span>
                    <p className="text-slate-700">{plant.bahagiNaGinagamit || '---'}</p>
                  </div>

                  <div>
                    <span className="font-bold text-slate-900 uppercase text-[10px] block text-emerald-800">
                      Paraan ng Paggamit:
                    </span>
                    <p className="text-slate-700 whitespace-pre-line">
                      {plant.paraanNgPagamit || '---'}
                    </p>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-slate-900 uppercase text-[10px] block text-emerald-800">
                    Tatlong mga Pag-iingat:
                  </span>
                  <ol className="list-decimal list-inside space-y-1 text-slate-700 mt-1">
                    {[0, 1, 2].map((idx) => (
                      <li key={idx}>{plant.mgaPagiingat?.[idx] || '---'}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Disclaimer */}
        <div className="pt-6 border-t border-slate-300 text-[10px] text-slate-500 text-center">
          <p>
            Ang libreto na ito ay para sa pangkalahatang impormasyon lamang. Laging kumonsulta sa doktor o health professional.
          </p>
        </div>
      </div>
    </div>
  );
};
