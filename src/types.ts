export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  transmission: 'Manual' | 'Automático';
  type: string; // 'JDM', 'Superbike', 'Tuning', 'Legend', 'Rally', 'Exóticos', 'Clássicos'
  category: 'Carro' | 'Moto';
  engine: string; // 'RB26DETT', '1103cc', etc.
  specs: {
    power?: string; // e.g. "650 HP"
    torque?: string; // e.g. "720 NM"
    zeroToHundred?: string; // e.g. "3.2s"
    topSpeed?: string; // e.g. "315 km/h"
    weight?: string; // e.g. "1,540 kg"
    traction?: string; // e.g. "ATTESA E-TS 4WD"
    zeroToTwoHundred?: string; // e.g. "9.8s"
  };
  description: string;
  bullets: string[];
  image: string;
  gallery: string[];
  tags: string[];
  isFeatured?: boolean;
  statusBadge?: string; // 'EM ALTA', 'NOVO', 'JDM Classic', etc
  km: number;
  city: string;
  contactPhone?: string;
  contactName?: string;
  contactEmail?: string;
  isSold?: boolean;
  views?: number;
}

export interface AdvancedFilters {
  brand: string;
  model: string;
  yearFrom: string;
  yearTo: string;
  state: string;
  city: string;
  km: string;
  priceRange: string;
  fuel: string;
  transmission: string;
}
