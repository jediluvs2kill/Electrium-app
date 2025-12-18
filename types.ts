
export interface EnergyAsset {
  id: string;
  type: 'Bus' | 'Truck' | 'Van' | 'Passenger';
  name: string;
  location: { lat: number; lng: number };
  storedEnergy: number; // kWh
  surplusAvailable: number; // kWh
  pricePerKWh: number; // in credits
  efficiency: number; // %
  lastSync: string;
}

export interface NetworkStats {
  totalRecovered: number;
  activeNodes: number;
  gridSavings: number;
  carbonReduced: number;
}

export interface Transaction {
  id: string;
  assetId: string;
  buyerName: string;
  amount: number;
  cost: number;
  timestamp: string;
}

export enum AppSection {
  DASHBOARD = 'dashboard',
  MARKETPLACE = 'marketplace',
  NETWORK_MAP = 'network_map',
  INSIGHTS = 'insights'
}
