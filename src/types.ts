export interface PlantData {
  id: number; // 1 to 10
  lokalNaPangalan: string; // Lokal na pangalan (editable)
  siyentipikoNaPangalan: string; // Siyentipiko na pangalan
  larawanUrl: string; // Larawan ng halaman (Image URL or base64)
  bahagiNaGinagamit: string; // Bahagi na ginagamit (e.g. Dahon, Ugat, Bunga)
  paraanNgPagamit: string; // Paraan ng paggamit (Method of use)
  mgaPagiingat: [string, string, string]; // Tatlong mga pag-iingat
  notes?: string;
  isBookmarked?: boolean;
}

export type ViewMode = 'read' | 'edit' | 'grid' | 'print';

export interface BookletSettings {
  bookTitle: string;
  bookSubtitle: string;
  ownerName: string;
  pangwakasText?: string;
  themeColor: 'emerald' | 'sage' | 'amber' | 'terracotta';
  soundEnabled: boolean;
}
