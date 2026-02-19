
import { EnergyMedium, ConsumptionData, Alert } from './types';

export const generateMockData = (): ConsumptionData[] => {
  const data: ConsumptionData[] = [];
  const locations = ['Prague HQ', 'Brno Branch', 'Ostrava Warehouse'];
  const mediums = [EnergyMedium.ELECTRICITY, EnergyMedium.GAS, EnergyMedium.WATER, EnergyMedium.HEAT];
  
  const now = new Date();
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    locations.forEach(loc => {
      mediums.forEach(med => {
        const base = med === EnergyMedium.ELECTRICITY ? 200 : med === EnergyMedium.GAS ? 150 : 50;
        const val = base + Math.random() * 50;
        data.push({
          timestamp: dateStr,
          value: parseFloat(val.toFixed(2)),
          cost: parseFloat((val * (med === EnergyMedium.GAS ? 2.5 : 4.8)).toFixed(2)),
          co2: parseFloat((val * 0.42).toFixed(2)),
          medium: med,
          location: loc
        });
      });
    });
  }
  return data;
};

export const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    severity: 'high',
    location: 'Prague HQ - Meter #204',
    message: 'Anomaly detected: 25% increase in baseline consumption over 24h.',
    timestamp: '2024-05-20 08:45',
    resolved: false
  },
  {
    id: '2',
    severity: 'medium',
    location: 'Brno Branch',
    message: 'Water leak suspected: Continuous flow during non-working hours.',
    timestamp: '2024-05-19 22:15',
    resolved: false
  },
  {
    id: '3',
    severity: 'low',
    location: 'Ostrava Warehouse',
    message: 'Planned maintenance required for Gas Meter G-400.',
    timestamp: '2024-05-18 10:00',
    resolved: true
  }
];
