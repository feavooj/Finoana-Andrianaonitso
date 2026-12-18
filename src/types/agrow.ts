export type FiliereType = 'perishable' | 'non-perishable';

export type UserRole = 'acheteur' | 'fournisseur';

export type StorageRegime = 'Frais (+2°C / +4°C)' | 'Frais (+4°C)' | 'Surgelé (-18°C)' | 'Ambiant (15°C / 20°C)';

export interface PriceTier {
  minPallets: number;
  maxPallets: number | null;
  pricePerUnit: number;
  label: string;
}

export interface ThermalCheckpoint {
  stage: string;
  temperature: string;
  verifiedAt: string;
}

export interface AgrowLot {
  id: string;
  code: string;
  title: string;
  filiere: FiliereType;
  category: string;
  supplierName: string;
  origin: string;
  availabilityLabel: string;
  regime: StorageRegime;
  badgeText: string;
  dlcOrDluo: string;
  unitLabel: string;
  basePricePerUnit: number;
  kgPerPallet: number;
  availablePallets: number;
  minOrderPallets: number;
  certifications: string[];
  sanitaryRef: string;
  description: string;
  priceTiers: PriceTier[];
  thermalCheckpoints: ThermalCheckpoint[];
  isUserPublished?: boolean;
}

export interface UserAccount {
  id: string;
  companyName: string;
  siret: string;
  email: string;
  role: UserRole;
  activity: string;
  kbisStatus: 'Vérifié' | 'En cours (24 h)';
  createdAt: string;
}

export interface QuoteRequest {
  id: string;
  lotCode: string;
  lotTitle: string;
  supplierName: string;
  pallets: number;
  unitPrice: number;
  totalEstimated: number;
  deliveryMode: 'Franco de port' | 'Départ producteur';
  requestedDate: string;
  companyName: string;
  notes: string;
  status: 'Confirmée · Séquestre prêt' | 'Devis transmis au fournisseur';
  createdAt: string;
}
