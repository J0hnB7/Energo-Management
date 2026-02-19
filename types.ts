
export enum EnergyMedium {
  ELECTRICITY = 'Electricity',
  GAS = 'Gas',
  WATER = 'Water',
  HEAT = 'Heat'
}

export interface ConsumptionData {
  timestamp: string;
  value: number;
  cost: number;
  co2: number;
  medium: EnergyMedium;
  location: string;
}

export interface KPI {
  title: string;
  value: string;
  unit: string;
  trend: number;
  trendLabel: string;
  icon: string;
  color: string;
}

export interface Alert {
  id: string;
  severity: 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
  location: string;
  resolved: boolean;
}

export type View = 'dashboard' | 'analytics' | 'esg' | 'alerts';
